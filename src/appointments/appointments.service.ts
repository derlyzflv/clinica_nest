import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { PatientsService } from '../patients/patients.service.js'

@Injectable()
export class AppointmentsService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly pacientesService: PatientsService
    ) { }

    async create(data: { patient_id: number; doctor_id: number, created_by: number; appointment_date: string; appointment_time: string }) {
        const paciente = await this.pacientesService.findOne(data.patient_id)
        if (!paciente) throw new NotFoundException('El paciente no existe')

        const dateOnly = data.appointment_date.split('T')[0]
        const timeFormatted =
            data.appointment_time.length === 5
                ? `${data.appointment_time}:00`
                : data.appointment_time

        return this.prisma.appointments.create({
            data: {
                ...data,
                appointment_date: new Date(`${dateOnly}T12:00:00.000Z`),
                appointment_time: data.appointment_time.includes('T')
                    ? new Date(data.appointment_time)
                    : new Date(`1970-01-01T${timeFormatted}.000Z`),
            },
        })
    }

    findAll() {
        return this.prisma.appointments.findMany()
    }
}