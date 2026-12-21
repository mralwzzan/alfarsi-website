// شعار المكتب كما في البروفايل: علامة الميزان + اسم المكتب بالخط الديواني
// tone="dark" على الخلفيات الفاتحة، tone="light" على الخلفيات العنابية
export function BrandMark({ tone = 'dark', className = '' }) {
  return (
    <img
      src={tone === 'light' ? '/brand/mark-light.svg' : '/brand/mark.svg'}
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

export default function BrandLogo({ tone = 'dark', alt = '', className = '', markClass = 'h-11 w-auto', wordClass = 'h-9 w-auto' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} role="img" aria-label={alt}>
      <BrandMark tone={tone} className={markClass} />
      <img
        src={tone === 'light' ? '/brand/wordmark-ar-light.png' : '/brand/wordmark-ar-dark.png'}
        alt=""
        aria-hidden="true"
        className={wordClass}
      />
    </span>
  );
}
