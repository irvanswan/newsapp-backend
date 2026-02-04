import { Body, Controller, Get, Ip, Post, Put } from '@nestjs/common';
import { ContactService } from '@/services/contact.service';
import { CreateContactDto } from '@/dto/contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  async getSubmited(
    @Ip() ip: string,
  ) {
    return this.contactService.getMySubmition(ip);
  }
  
  @Put()
  async editSubmited(
    @Body() body: CreateContactDto,
    @Ip() ip: string,
  ) {
    return this.contactService.updateContactMe(ip, body);
  }

  @Post()
  async createSubmited(
    @Body() body: CreateContactDto,
    @Ip() ip: string,
  ) {
    return this.contactService.contactMe(ip, body);
  }
}
