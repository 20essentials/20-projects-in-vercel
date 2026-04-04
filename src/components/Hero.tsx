import '@/styles/Hero.css';
import { withBase } from '@/utils/functionsTs';
const imgVercel = withBase('/assets/vercel.svg');

export function Hero() {
  return (
    <article className='hero'>
      <h3>
        20 Projects in Vercel <img src={imgVercel} alt='Img in Vercel' />
      </h3>
    </article>
  );
}
