import { Body, Controller, Ip, Post } from '@nestjs/common';
import { ContactService } from '@/services/contact.service';
import { CreateContactDto } from '@/dto/contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  async submit(
    @Body() body: CreateContactDto,
    @Ip() ip: string,
  ) {
    return this.contactService.contactMe(ip, body);
  }
}
