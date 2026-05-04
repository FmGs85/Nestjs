import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PrismaService } from '../prisma.service';
export declare class ContactsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, createContactDto: CreateContactDto): import("@prisma/client").Prisma.Prisma__ContactClient<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(userId: number): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }[]>;
    findOne(id: number, userId: number): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
    update(id: number, userId: number, updateContactDto: UpdateContactDto): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
    remove(id: number, userId: number): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
}
