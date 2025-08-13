import '@/styles/ContainerCards.css';
import { withBase } from '@/utils/functionsTs';

const arrayOfSliders = [
  {
    title: 'PlaylistHub',
    repo: 'https://github.com/20essentials/PlaylistHub',
    web: 'https://playlist-hub.vercel.app/',
    localImage: '/assets/playlisthub.avif',
    id: '001'
  },
  {
    title: 'Wave Background',
    repo: 'https://github.com/20essentials/project-1096',
    web: 'https://20essentials.github.io/project-1096/',
    localImage: '/assets/project-1096.avif',
    id: '002'
  },
  {
    title: 'Server Island in Astro',
    repo: 'https://github.com/20essentials/project-000-929',
    web: 'https://20essentials.github.io/project-000-929/',
    localImage: '/assets/n929.avif',
    id: '003'
  },
  {
    title: 'ScrollList',
    repo: 'https://github.com/20essentials/project-1100',
    web: 'https://20essentials.github.io/project-1100/',
    localImage: '/assets/project-1100.avif',
    id: '004'
  },
  {
    title: 'MagicLoader',
    repo: 'https://github.com/20essentials/project-1102',
    web: 'https://20essentials.github.io/project-1102/',
    localImage: '/assets/project-1102.avif',
    id: '005'
  },
  {
    title: 'Flip Move',
    repo: 'https://github.com/20essentials/project-1103',
    web: 'https://20essentials.github.io/project-1103/',
    localImage: '/assets/project-1103.avif',
    id: '006'
  },
  {
    title: 'Globe',
    repo: 'https://github.com/20essentials/project-1106',
    web: 'https://20essentials.github.io/project-1106/',
    localImage: '/assets/project-1106.avif',
    id: '007'
  },
  {
    title: 'Smokey Background',
    repo: 'https://github.com/20essentials/project-1107',
    web: 'https://20essentials.github.io/project-1107/',
    localImage: '/assets/project-1107.avif',
    id: '008'
  },
  {
    title: 'Ripple',
    repo: 'https://github.com/20essentials/project-1109',
    web: 'https://20essentials.github.io/project-1109/',
    localImage: '/assets/project-1109.avif',
    id: '009'
  },
  {
    title: 'Glass Folder',
    repo: 'https://github.com/20essentials/project-1111',
    web: 'https://20essentials.github.io/project-1111/',
    localImage: '/assets/project-1111.avif',
    id: '010'
  },
  {
    title: 'Particles Background',
    repo: 'https://github.com/20essentials/project-1112',
    web: 'https://20essentials.github.io/project-1112/',
    localImage: '/assets/project-1112.avif',
    id: '011'
  },
  {
    title: 'Image Trail Effec',
    repo: 'https://github.com/20essentials/project-1114',
    web: 'https://20essentials.github.io/project-1114/',
    localImage: '/assets/project-1114.avif',
    id: '012'
  },
  {
    title: 'Interactive Card',
    repo: 'https://github.com/20essentials/project-1116',
    web: 'https://20essentials.github.io/project-1116/',
    localImage: '/assets/project-1116.avif',
    id: '013'
  },
  {
    title: 'Model Viewer',
    repo: 'https://github.com/20essentials/project-1118',
    web: 'https://20essentials.github.io/project-1118/',
    localImage: '/assets/project-1118.avif',
    id: '014'
  },
  {
    title: 'Game',
    repo: 'https://github.com/20essentials/project-1121',
    web: 'https://20essentials.github.io/project-1121/',
    localImage: '/assets/project-1121.avif',
    id: '015'
  },
  {
    title: 'Sphere',
    repo: 'https://github.com/20essentials/project-1123',
    web: 'https://20essentials.github.io/project-1123/',
    localImage: '/assets/project-1123.avif',
    id: '016'
  },
  {
    title: 'Antique Camera',
    repo: 'https://github.com/20essentials/project-1124',
    web: 'https://20essentials.github.io/project-1124/',
    localImage: '/assets/project-1124.avif',
    id: '017'
  },
  {
    title: 'Tik Tok Clon',
    repo: 'https://github.com/20essentials/project-1000',
    web: 'https://20essentials.github.io/project-1000/',
    localImage: '/assets/project-1000.avif',
    id: '018'
  },
  {
    title: 'Cube',
    repo: 'https://github.com/20essentials/project-1127',
    web: 'https://20essentials.github.io/project-1127/',
    localImage: '/assets/project-1127.avif',
    id: '019'
  },
  {
    title: 'Duck',
    repo: 'https://github.com/20essentials/project-1128',
    web: 'https://20essentials.github.io/project-1128/',
    localImage: '/assets/project-1128.avif',
    id: '020'
  }
];

export function ContainerCards() {
  return (
    <article className='container-cards'>
      <aside className='container-left am-container'>
        <section className='container'>
          {arrayOfSliders.slice(0, 10).map(({ localImage, repo, id }, i) => (
            <a
              key={id}
              href={repo}
              className='item'
              style={{ ['--rot' as any]: i }}
            >
              <img src={withBase(localImage)} alt='Image Number 1' />
            </a>
          ))}
        </section>
      </aside>
      <aside className='container-right am-container'>
        <section className='container'>
          {arrayOfSliders.slice(10, 20).map(({ localImage, repo, id }, i) => (
            <a
              key={id}
              href={repo}
              className='item'
              style={{ ['--rot' as any]: i }}
            >
              <img src={withBase(localImage)} alt='Image Number 1' />
            </a>
          ))}
        </section>
      </aside>
    </article>
  );
}
