import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    create(req: any, createContactDto: CreateContactDto): import("@prisma/client").Prisma.Prisma__ContactClient<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(req: any): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }[]>;
    findOne(req: any, id: string): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
    update(req: any, id: string, updateContactDto: UpdateContactDto): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
    remove(req: any, id: string): Promise<{
        id: number;
        nome: string;
        email: string;
        telefone: string;
        createdAt: Date;
        userId: number;
    }>;
}
