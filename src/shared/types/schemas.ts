import { z } from 'zod';

/** Single source of truth for content + API shapes. Shared by the app, the content CLI and tests. */

export const DifficultySchema = z.enum(['easy', 'medium', 'hard']);
export const RightsSchema = z.enum(['owned', 'licensed', 'permission-granted', 'official-public', 'unknown']);
export const ReviewStatusSchema = z.enum(['unreviewed', 'verified', 'corrected', 'needs-human', 'rejected']);
export const SetTypeSchema = z.enum(['paper', 'recreated', 'mock', 'practice']);
export const SetStatusSchema = z.enum(['draft', 'published', 'retired']);

const slug = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'use lowercase letters, digits and dashes');
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'use YYYY-MM-DD');

/** Marking basis. `negative` is the magnitude deducted per wrong answer (0.25 means -0.25). */
export const MarkingSchema = z.object({
  correct: z.number().positive(),
  negative: z.number().nonnegative(),
  unattempted: z.number().default(0),
});

export const ExamTemplateSchema = z
  .object({
    id: slug,
    name: z.string().min(1),
    kind: z.enum(['imu-cet', 'sponsorship']),
    company: slug.optional(),
    durationMinutes: z.number().int().positive(),
    totalQuestions: z.number().int().positive(),
    sections: z.array(z.object({ name: z.string().min(1), count: z.number().int().positive() })).min(1),
    marking: MarkingSchema,
    verifiedOn: isoDate,
    sourceUrl: z.url().optional(),
    notes: z.string().optional(),
  })
  .refine((t) => t.sections.reduce((n, s) => n + s.count, 0) === t.totalQuestions, {
    message: 'section counts must add up to totalQuestions',
  });

export const SolutionStepSchema = z.object({
  title: z.string().min(1),
  explain: z.string().default(''),
  math: z.string().optional(),
});

export const ShortcutSchema = z.object({
  explain: z.string().min(1),
  math: z.string().optional(),
  timeSavedSeconds: z.number().int().nonnegative().optional(),
});

export const ReviewMetaSchema = z.object({
  status: ReviewStatusSchema.default('unreviewed'),
  reviewer: z.string().optional(),
  reviewedOn: isoDate.optional(),
  contentHash: z.string().optional(),
  confidence: z.enum(['high', 'medium', 'low']).optional(),
  approvedBy: z.string().optional(),
});

/** A picture that belongs to a question or its solution. Files live in public/img/ and need alt text. */
export const FigureSchema = z.object({
  src: z.string().regex(/^\/img\/[a-z0-9][a-z0-9/_.-]*\.(svg|png|webp|jpg)$/, 'use a path like /img/questions/name.svg'),
  alt: z.string().min(12, 'alt text must describe the picture (12+ characters)'),
  caption: z.string().optional(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const WaypointSchema = z.object({
  name: z.string().min(1).max(40),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  role: z.enum(['port', 'waypoint', 'strait', 'hazard']).default('waypoint'),
});

/** A sea route drawn on a real map. Leg courses and distances are computed, never typed in. */
export const RouteSchema = z.object({
  title: z.string().optional(),
  mode: z.enum(['rhumb', 'great-circle']).default('rhumb'),
  waypoints: z.array(WaypointSchema).min(2).max(45),
});
export const PublicRouteSchema = RouteSchema.extend({ map: z.string().optional() });

export const QuestionSchema = z.object({
  id: z.string().regex(/^[A-Z0-9]+(-[A-Z0-9]+)*$/, 'ids look like PHY-MECH-0042'),
  section: z.string().min(1),
  topic: z.string().min(1),
  subtopic: z.string().min(1),
  difficulty: DifficultySchema,
  idealSeconds: z.number().int().positive(),
  source: z.string().min(1),
  sourceUrl: z.url().optional(),
  collectedOn: isoDate.optional(),
  rights: RightsSchema,
  tags: z.array(z.string()).default([]),
  version: z.number().int().positive().default(1),
  exam: slug.optional(),
  company: slug.optional(),
  year: z.number().int().min(1990).max(2100).optional(),
  retired: z.boolean().default(false),
  review: ReviewMetaSchema.default({ status: 'unreviewed' }),
  text: z.string().min(1),
  options: z.array(z.string().min(1)).length(4),
  answer: z.number().int().min(0).max(3),
  steps: z.array(SolutionStepSchema).min(1),
  shortcut: ShortcutSchema.optional(),
  mistake: z.string().optional(),
  figure: FigureSchema.optional(),
  solutionFigure: FigureSchema.optional(),
  route: RouteSchema.optional(),
});

const BlueprintSchema = z.object({
  total: z.number().int().positive(),
  byTopic: z.record(z.string(), z.number().int().positive()).optional(),
  byDifficulty: z.record(DifficultySchema, z.number().int().nonnegative()).optional(),
  excludeUsedInMocks: z.array(z.string()).default([]),
  seed: z.number().int().default(1),
});

export const SetManifestSchema = z.object({
  id: slug,
  exam: slug,
  company: slug.optional(),
  year: z.number().int().min(1990).max(2100).optional(),
  type: SetTypeSchema,
  title: z.string().min(1),
  description: z.string().optional(),
  status: SetStatusSchema.default('draft'),
  /** Partial sets are smaller than the exam pattern (samples, sectionals). They are scored on the same marking. */
  partial: z.boolean().default(false),
  durationMinutes: z.number().int().positive().optional(),
  availableFrom: isoDate.optional(),
  sections: z
    .array(
      z
        .object({ name: z.string().min(1), questions: z.array(z.string()).optional(), blueprint: BlueprintSchema.optional() })
        .refine((s) => Boolean(s.questions) !== Boolean(s.blueprint), { message: 'give either questions or blueprint' }),
    )
    .min(1),
});

export const TaxonomySchema = z.record(z.string(), z.record(z.string(), z.array(z.string())));

// ---- Delivered shapes (what the browser and the API see) ----

export const PublicQuestionSchema = z.object({
  id: z.string(),
  section: z.string(),
  topic: z.string(),
  subtopic: z.string(),
  difficulty: DifficultySchema,
  idealSeconds: z.number(),
  text: z.string(),
  options: z.array(z.string()).length(4),
  figure: FigureSchema.optional(),
  route: PublicRouteSchema.optional(),
});

export const PublicSetSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  exam: z.string(),
  examName: z.string(),
  company: z.string().optional(),
  year: z.number().optional(),
  type: SetTypeSchema,
  partial: z.boolean(),
  durationMinutes: z.number(),
  marking: MarkingSchema,
  patternVerifiedOn: z.string(),
  contentHash: z.string(),
  sections: z.array(z.object({ name: z.string(), ids: z.array(z.string()) })),
  questions: z.array(PublicQuestionSchema),
});

export const CatalogEntrySchema = PublicSetSchema.omit({ questions: true, sections: true }).extend({
  questionCount: z.number(),
  sectionCounts: z.array(z.object({ name: z.string(), count: z.number() })),
  file: z.string(),
});

export const SolutionSchema = z.object({
  answer: z.number().int().min(0).max(3),
  steps: z.array(SolutionStepSchema),
  shortcut: ShortcutSchema.optional(),
  mistake: z.string().optional(),
  source: z.string(),
  version: z.number(),
  figure: FigureSchema.optional(),
});

export const SubmitRequestSchema = z.object({
  setId: z.string().min(1).max(120),
  contentHash: z.string().min(1).max(64),
  responses: z.record(
    z.string().max(40),
    z.object({
      selected: z.number().int().min(0).max(3).nullable(),
      timeSpent: z.number().min(0).max(24 * 3600),
      marked: z.boolean().optional(),
    }),
  ),
});

export type Difficulty = z.infer<typeof DifficultySchema>;
export type Marking = z.infer<typeof MarkingSchema>;
export type ExamTemplate = z.infer<typeof ExamTemplateSchema>;
export type SolutionStep = z.infer<typeof SolutionStepSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type SetManifest = z.infer<typeof SetManifestSchema>;
export type Taxonomy = z.infer<typeof TaxonomySchema>;
export type PublicQuestion = z.infer<typeof PublicQuestionSchema>;
export type PublicSet = z.infer<typeof PublicSetSchema>;
export type CatalogEntry = z.infer<typeof CatalogEntrySchema>;
export type Figure = z.infer<typeof FigureSchema>;
export type Route = z.infer<typeof RouteSchema>;
export type PublicRoute = z.infer<typeof PublicRouteSchema>;
export type Waypoint = z.infer<typeof WaypointSchema>;
export type Solution = z.infer<typeof SolutionSchema>;
export type SubmitRequest = z.infer<typeof SubmitRequestSchema>;

// ---- Interview bank (not part of timed tests) ----

export const InterviewSchema = z.object({
  id: z.string().regex(/^INT(-[A-Z0-9]+)+$/, 'interview ids look like INT-NAV-001'),
  category: z.string().min(1),
  company: slug.optional(),
  difficulty: DifficultySchema,
  asked: z.enum(['often', 'sometimes', 'rarely']).default('sometimes'),
  source: z.string().min(1),
  sourceUrl: z.url().optional(),
  collectedOn: isoDate.optional(),
  rights: RightsSchema,
  tags: z.array(z.string()).default([]),
  review: ReviewMetaSchema.default({ status: 'unreviewed' }),
  question: z.string().min(5),
  answer: z.string().min(40, 'a model answer needs at least a few sentences'),
  keyPoints: z.array(z.string().min(1)).min(2),
  followUps: z.array(z.string().min(1)).default([]),
  tip: z.string().optional(),
  route: RouteSchema.optional(),
});
export type Interview = z.infer<typeof InterviewSchema>;
