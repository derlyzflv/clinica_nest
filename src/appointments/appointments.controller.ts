import {
    Body,
    Controller,
    Get,
    Post
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';

@Controller('appointments')
export class AppointmentsController {
    constructor(private readonly appointmentsService: AppointmentsService) { }

    @Post()
    create(@Body() body: any) {
        return this.appointmentsService.create(body)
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

    @Get()
    findAll() {
        return this.appointmentsService.findAll()
    }
}