import { IsInt, Matches, Min } from 'class-validator';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class MoveCardDto {
  @Matches(UUID_REGEX, { message: 'columnId deve ser um UUID valido' })
  columnId: string;

  @IsInt()
  @Min(1)
  position: number;
}
