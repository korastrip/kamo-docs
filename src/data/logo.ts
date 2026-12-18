// The Kamo mark: three dispatch queues on a violet squircle (viewBox 0 0 32 32).
const squircle = 'M9.5 0h13C29 0 32 3 32 9.5v13c0 6.5-3 9.5-9.5 9.5h-13C3 32 0 29 0 22.5v-13C0 3 3 0 9.5 0Z';

const queues = `<g fill="#fff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" transform="translate(-0.6 0)">
  <path d="M10 8.2H22L20.2 11H8.2Z"/>
  <path d="M13 14.6H25L23.2 17.4H11.2Z" opacity=".75"/>
  <path d="M10 21H22L20.2 23.8H8.2Z" opacity=".5"/>
</g>`;

export function logoSVG(color = '#7c3aed') {
  return `<path d="${squircle}" fill="${color}"/>${queues}`;
}
