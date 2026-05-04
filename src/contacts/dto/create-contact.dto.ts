import { IsNotEmpty, IsOptional, IsString, IsEmail, ValidateIf } from 'class-validator';

export class CreateContactDto {
  @IsNotEmpty({ message: 'O nome do contato é obrigatório.' })
  @IsString()
  nome: string;

  @IsOptional()
  @IsEmail({}, { message: 'Formato de email inválido.' })
  email?: string;

  @IsOptional()
  @IsString()
  telefone?: string;

  @ValidateIf((o) => !o.telefone && !o.email)
  @IsNotEmpty({ message: 'O contato deve ter pelo menos um telefone ou email.' })
  _atLeastOne?: string;
}