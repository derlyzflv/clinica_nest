import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Put,
    Post,
    UseGuards,
} from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { PatientsService } from './patients.service.js'
import { CreatePatientDto } from './dto/create-patient.dto.js'
import { UpdatePatientDto } from './dto/update-patient.dto.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/guards/decorators/roles.decorator.js'

@ApiTags('Pacientes')
@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('RECEPCIONISTA')
export class PatientsController {
    constructor(private readonly patientsService: PatientsService) { }

    @ApiOperation({ summary: 'Lista todos los pacientes' })
    @Get()
    findAll() {
        return this.patientsService.findAll()
    }

    @ApiOperation({ summary: 'Obtiene un paciente por ID' })
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.patientsService.findOne(Number(id))
    }

    @ApiOperation({ summary: 'Crea un nuevo paciente' })
    @Post()
    create(@Body() dto: CreatePatientDto) {
        return this.patientsService.create(dto)
    }

    @ApiOperation({ summary: 'Actualiza un paciente por ID' })
    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdatePatientDto) {
        return this.patientsService.update(Number(id), dto)
    }

    @ApiOperation({ summary: 'Elimina un paciente por ID' })
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.patientsService.remove(Number(id))
    }
}