import { z } from "zod";

/** Step 1: Service Info */
export const serviceInfoSchema = z.object({
  branch: z.enum(["army", "navy", "air_force", "marines", "coast_guard", "space_force"]),
  startDate: z.string().min(1, "Required"),
  endDate: z.string().min(1, "Required"),
  rank: z.string().min(1, "Required"),
  mos: z.string().optional(),
  dutyStations: z.string().min(1, "List your duty stations"),
  deployments: z.string().optional(),
});

/** Step 2: Condition Info */
export const conditionSchema = z.object({
  conditionName: z.string().min(1, "What condition are you claiming?"),
  currentDiagnosis: z.string().optional(),
  dateFirstNoticed: z.string().min(1, "When did you first notice symptoms?"),
  currentSeverity: z.enum(["mild", "moderate", "severe", "total"]),
});

/** Step 3: In-Service Events */
export const inServiceEventSchema = z.object({
  eventDescription: z.string().min(20, "Describe the event in at least 20 characters"),
  eventDate: z.string().optional(),
  witnesses: z.string().optional(),
  documentedInRecords: z.boolean(),
});

/** Step 4: Symptoms & Impact */
export const symptomsSchema = z.object({
  currentSymptoms: z.string().min(10, "Describe your current symptoms"),
  dailyLifeImpact: z.string().min(10, "How does this affect your daily life?"),
  workImpact: z.string().min(10, "How does this affect your ability to work?"),
  relationshipImpact: z.string().optional(),
  treatmentHistory: z.string().optional(),
});

/** Step 5: Nexus / Connection */
export const nexusSchema = z.object({
  connectionExplanation: z.string().min(10, "How is this connected to your service?"),
  continuityOfSymptoms: z.boolean(),
  medicalOpinions: z.string().optional(),
});

/** Step 6: Review & Additional Info */
export const additionalInfoSchema = z.object({
  additionalContext: z.string().optional(),
  tone: z.enum(["formal", "conversational", "direct"]).default("direct"),
});

export type ServiceInfo = z.infer<typeof serviceInfoSchema>;
export type ConditionInfo = z.infer<typeof conditionSchema>;
export type InServiceEvent = z.infer<typeof inServiceEventSchema>;
export type Symptoms = z.infer<typeof symptomsSchema>;
export type NexusInfo = z.infer<typeof nexusSchema>;
export type AdditionalInfo = z.infer<typeof additionalInfoSchema>;

export interface StatementFormData {
  serviceInfo: ServiceInfo;
  condition: ConditionInfo;
  inServiceEvent: InServiceEvent;
  symptoms: Symptoms;
  nexus: NexusInfo;
  additionalInfo: AdditionalInfo;
}

export interface GeneratedStatement {
  content: string;
  wordCount: number;
  readabilityScore: number;
  suggestions: string[];
}
