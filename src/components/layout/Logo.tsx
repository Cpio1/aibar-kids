/** Логотип: месяц («Ай») со звёздочкой в солнечном круге. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden focusable="false" className={className}>
      <path
        d="M24 2.5c6 0 9.5 2.6 13.2 5.6 3.8 3 8.3 6.6 8.3 14.5 0 8.2-3.5 13.7-8.6 17.4C32 43.6 28.4 45.5 23.6 45.5 16.8 45.5 11 42.5 7.3 37.8 4 33.6 2.5 28.6 2.5 23.4 2.5 15.6 6 10 10.8 6.6 14.6 3.9 19 2.5 24 2.5Z"
        fill="#FFBD59"
      />
      <path d="M28.5 12.5a12 12 0 1 0 6.8 20.6 10 10 0 1 1-6.8-20.6Z" fill="#8278DF" />
      <path d="m33 13 1.3 2.8 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4L33 13Z" fill="#FFFFFF" />
      <circle cx="14.5" cy="13" r="2" fill="#FF927C" />
      <circle cx="38" cy="33" r="1.6" fill="#79CBEA" />
    </svg>
  );
}
