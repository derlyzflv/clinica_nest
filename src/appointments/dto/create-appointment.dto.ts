import { ApiProperty } from '@nestjs/swagger'
import { IsDateString, IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator'

export class CreateAppointmentDto {
    @ApiProperty({ example: '4' })
    @IsNumber()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    patient_id: number

    @ApiProperty({ example: '12' })
    @IsNumber()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    doctor_id: number

    @ApiProperty({ example: '15' })
    @IsNumber()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    created_by: number

    @ApiProperty({ example: '2026-12-04' })
    @IsString()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    appointment_date: string

    @ApiProperty({ example: '10:00' })
    @IsString()
    @IsNotEmpty({ message: 'Este campo es obligatorio' })
    appointment_time: string
}