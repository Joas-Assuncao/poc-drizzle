import { execution } from '@/app/actions/createOrder';

export default function Page() {
  async function handleCreateOrder() {
    'use server';
    await execution();
  }

  return (
    <form action={handleCreateOrder}>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' type='submit'>
        Criar Pedido
      </button>
    </form>
  );
}
