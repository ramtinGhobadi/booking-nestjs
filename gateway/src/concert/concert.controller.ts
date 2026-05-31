import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ConcertService } from './concert.service';
import { JwtAuthGuard } from 'src/guards/JwtAuthGuard';
import { AdminRoleGuard } from 'src/guards/admin-role.guard';
import { CreateConcertDto } from './dtos/CreateConcertDto';
import { ChangeStatusDto } from './dtos/ChangeStatusDto';
import { UpdateConcertDto } from './dtos/UpdateConcertDto';
import { OptionalParseIntPipe } from 'src/Pipe/OptionalParseIntPipe';

@Controller('concert')
export class ConcertController {

  constructor(
    private readonly concertService: ConcertService,
  ) { }

  @Post('/create')
  @UseGuards(JwtAuthGuard, AdminRoleGuard)
  async create(@Body() createConcertDto: CreateConcertDto) {
    return await this.concertService.create(createConcertDto)
  }

  @Put('/edit/:id')
  @UseGuards(JwtAuthGuard, AdminRoleGuard)
  async update(
    @Body() updateConcertDto: UpdateConcertDto,
    @Param('id') id: number
  ) {
    try {
      return await this.concertService.update(id, updateConcertDto)
    } catch (error) {
      throw error;
    }
  }


  @Put('/change-status/:id')
  async changeStatus(
    @Body() changeStatusDto: ChangeStatusDto,
    @Param('id') id: number
  ) {
    try {
      return this.concertService.changeStatus(changeStatusDto, id)
    } catch (error) {
      throw error;
    }

  }
 @Get("/list")
  async list(
   @Query('id', OptionalParseIntPipe) id?: number
  ){
    try {
         return await this.concertService.list(id)
    } catch (error) {
      throw error
    }
  }
 

}
