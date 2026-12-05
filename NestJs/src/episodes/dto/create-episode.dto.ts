import { IsInt, IsString, Min, MinLength } from "class-validator";

export class CreateEpisodeDto {
  @IsString() @MinLength(1) title: string;
  @IsInt() @Min(1) season: number;
  @IsInt() @Min(1) number: number;
}