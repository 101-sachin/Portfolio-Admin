interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Loading = ({ size = 'md', className = '' }: LoadingProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8 border-2',
    md: 'w-12 h-12 border-3',
    lg: 'w-16 h-16 border-4',
  };

  return (
    <div className={`flex items-center justify-center min-h-screen ${className}`}>
      <div
        className={`${sizeClasses[size]} border-[#4454c3] border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default Loading;
