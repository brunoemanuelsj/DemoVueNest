import { IsNotEmpty, IsOptional, IsString, IsIn, Matches } from 'class-validator';

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export class CreateCardDto {
  @IsString()
  @IsNotEmpty({ message: 'Titulo e obrigatorio' })
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(['Baixa', 'Media', 'Alta'], { message: 'Prioridade deve ser Baixa, Media ou Alta' })
  priority?: string;

  @IsOptional()
  @Matches(ISO_DATE_REGEX, { message: 'Data deve estar no formato YYYY-MM-DD' })
  dueDate?: string;
}
