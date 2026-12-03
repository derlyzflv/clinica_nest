import { ApiProperty } from '@nestjs/swagger'
import { IsDateString, IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class CreatePatientDto {
    @ApiProperty({ example: 'Ana' })
    @IsString()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    first_name: string

    @ApiProperty({ example: 'Huanca' })
    @IsString()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    last_name: string

    @ApiProperty({ example: 'anahuanca@gmail.com' })
    @IsEmail({}, { message: 'El correo no tiene un formato válido' })
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    email: string

    @ApiProperty({ example: '1990-01-01' })
    @IsDateString({}, { message: 'La fecha debe ser una fecha válida' })
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    birth_date: string
}