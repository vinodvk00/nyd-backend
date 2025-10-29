export class CreateTrackDto {
  description: string;
  start: Date;
  duration?: number;
  projectName?: string;
}
