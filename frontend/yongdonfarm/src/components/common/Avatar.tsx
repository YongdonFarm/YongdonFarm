interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-12 w-12',
  md: 'h-14 w-14',
  lg: 'h-28 w-28',
};

const Avatar = ({ src, alt, size = 'md' }: AvatarProps) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`${sizeMap[size]} rounded-full object-cover shadow-sm`}
    />
  );
};

export default Avatar;