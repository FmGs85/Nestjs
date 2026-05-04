import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ContactsService {
  constructor(private prisma: PrismaService) {}

  create(userId: number, createContactDto: CreateContactDto) {
    return this.prisma.contact.create({
      data: {
        nome: createContactDto.nome,
        email: createContactDto.email ?? '',
        telefone: createContactDto.telefone ?? '',
        userId: userId,
      },
    });
  }

  findAll(userId: number) {
    return this.prisma.contact.findMany({
      where: { userId },
      orderBy: { nome: 'asc' },
    });
  }

  async findOne(id: number, userId: number) {
    const contact = await this.prisma.contact.findUnique({ where: { id } });

    if (!contact || contact.userId !== userId) {
      throw new NotFoundException('Contato não encontrado.');
    }

    return contact;
  }

  async update(id: number, userId: number, updateContactDto: UpdateContactDto) {
    await this.findOne(id, userId);

    return this.prisma.contact.update({
      where: { id },
      data: updateContactDto,
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);

    return this.prisma.contact.delete({ where: { id } });
  }
}