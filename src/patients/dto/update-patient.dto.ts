import { PartialType } from '@nestjs/mapped-types'
import { ApiProperty } from '@nestjs/swagger'
import { CreatePatientDto } from './create-patient.dto.js'

export class UpdatePatientDto extends PartialType(CreatePatientDto) { }