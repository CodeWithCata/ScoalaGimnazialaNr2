import Image from "next/image";

interface NewsCardProps {
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ title, description, imageUrl, date }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 flex flex-col h-full">
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={true} // lazy load below the fold
        />
      </div>
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <h1 className="text-xl font-bold text-gray-800 mb-2">{title}</h1>
          <p className="text-gray-700 text-sm line-clamp-1 ">{description}</p>
        </div>
        <p className="text-gray-600 text-xs mt-4">{date}</p>
      </div>
    </div>
  );
};

export default NewsCard;
