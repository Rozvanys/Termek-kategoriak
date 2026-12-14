import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config'
import { AllergiTypes, Prisma, PrismaClient } from '../generated/prisma/client.js';
import { Faker, hu } from '@faker-js/faker';


const faker = new Faker({ locale: [hu] })

const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_DB,
});
const db = new PrismaClient({ adapter })

async function main() {
    try{
        console.log('seeding...');
        const categories = [
            'cakes',
            'fruits',
            'cheese',
            'frozen',
            'toys',
        ]
        await db.category.createMany({
            data: categories.map(c => ({name: c}))
        })

        for (let i = 0; i < 100; i++) {
            await db.product.create({
                data:{
                    name: faker.commerce.product(),
                    price: faker.number.int({
                        min: 1000,
                        max: 25000,
                       multipleOf: 500, 
                    }),
                    saleStart: faker.date.soon(),
                    categoryId: faker.number.int({ min: 1, max: 5 }),
                    allergy: faker.helpers.enumValue(AllergiTypes),
                }
            })
        }
    }finally{
        db.$disconnect();
    }
}

main()


