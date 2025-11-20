'use server';

import { eq } from 'drizzle-orm';

import { db } from '@/db/drizzle';
import { orders, users } from '@/db/schema';
import { Saga } from '@/shared/saga/Saga';

const saga = new Saga();

export async function execution() {
  return saga.run(async () => {
    const [user] = await db
      .insert(users)
      .values({
        name: 'Joás',
      })
      .returning();

    console.log('criou usuario');

    if (user) {
      console.log('adding compensation user');
      saga.addCompensation(async () => {
        console.log({user})
        await db.delete(users).where(eq(users.id, user.id));
      });
    }

    const [order] = await db
      .insert(orders)
      .values({
        userId: user.id,
      })
      .returning();

      console.log('criou order');

    if (order) {
      console.log('adding compensation order');
      saga.addCompensation(async () => {
        await db.delete(orders).where(eq(orders.id, order.id));
      });
    }

    throw new Error();
  });
}
