import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CadastroDto {
  @ApiProperty({ example: 'Profa. Tânia Mota' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'tania.mota@escola.edu.br' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'SenhaForte@2026', minLength: 8 })
  @IsString()
  @MinLength(8)
  senha: string;
}
