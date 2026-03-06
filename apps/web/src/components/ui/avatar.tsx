import { cn } from '@/lib/utils';

interface AvatarProps {
  name: string;
  image?: string;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({
  name,
  image,
  size = 'default',
  className,
}: AvatarProps) {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    default: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className={cn('rounded-full object-cover', sizeClasses[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-emerald-500/20 text-emerald-400 font-medium flex items-center justify-center',
        sizeClasses[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
