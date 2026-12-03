import {
    Body,
    Controller,
    Get,
    Post
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { AppointmentsService } from './appointments.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';

@ApiTags('Citas')
@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentsService: AppointmentsService) { }

    @ApiOperation({ summary: 'Agrega una nueva cita' })
    @Post()
    create(@Body() dto: CreateAppointmentDto) {
        return this.appointmentsService.create(dto)
    }

    /*
    {
        "patient_id": 4,
        "doctor_id": 12,
        "created_by": 15,
        "appointment_date": "2026-11-14T00:00:00.000Z",
        "appointment_time": "1970-01-01T13:13:01.307Z"
    }
    */

    @ApiOperation({ summary: 'Obtiene todas las citas' })
    @Get()
    findAll() {
        return this.appointmentsService.findAll()
    }
}