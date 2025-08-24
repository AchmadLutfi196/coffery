import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: string;
    text?: string;
}

export function LoadingSpinner({ size = 'md', color = 'amber', text }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: 'w-6 h-6',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
    };

    const colorClasses = {
        amber: 'border-amber-500',
        orange: 'border-orange-500',
        blue: 'border-blue-500',
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-3">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className={`${sizeClasses[size]} border-4 border-gray-200 ${colorClasses[color as keyof typeof colorClasses]} border-t-transparent rounded-full`}
            />
            {text && (
                <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="text-gray-600 text-sm"
                >
                    {text}
                </motion.p>
            )}
        </div>
    );
}

interface SkeletonCardProps {
    className?: string;
}

export function SkeletonCard({ className = '' }: SkeletonCardProps) {
    return (
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 ${className}`}>
            {/* Image Skeleton */}
            <motion.div
                animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="h-48 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%]"
                style={{ backgroundSize: '200% 100%' }}
            />
            
            {/* Content Skeleton */}
            <div className="p-6 space-y-4">
                {/* Title */}
                <motion.div
                    animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.1 }}
                    className="h-6 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded"
                />
                
                {/* Description */}
                <div className="space-y-2">
                    <motion.div
                        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.2 }}
                        className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded"
                    />
                    <motion.div
                        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.3 }}
                        className="h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded w-3/4"
                    />
                </div>
                
                {/* Price and Button */}
                <div className="flex items-center justify-between">
                    <motion.div
                        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.4 }}
                        className="h-8 w-24 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded"
                    />
                    <motion.div
                        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.5 }}
                        className="h-10 w-32 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded-lg"
                    />
                </div>
            </div>
        </div>
    );
}
