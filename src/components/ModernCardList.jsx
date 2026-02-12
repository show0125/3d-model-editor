import React from 'react';

const ModernCardList = () => {
  const cards = [
    {
      id: 1,
      title: 'Modern Architecture',
      description: 'Explore the beauty of clean lines and minimalist design in modern architecture.',
      imageUrl: '/images/architecture.jpg', // Placeholder
    },
    {
      id: 2,
      title: 'Abstract Art',
      description: 'Discover the world of abstract art and its profound impact on modern culture.',
      imageUrl: '/images/abstract.jpg', // Placeholder
    },
    {
      id: 3,
      title: 'Nature Photography',
      description: 'Immerse yourself in the stunning landscapes and vibrant colors of nature.',
      imageUrl: '/images/nature.jpg', // Placeholder
    },
    {
      id: 4,
      title: 'Technology Trends',
      description: 'Stay updated with the latest advancements and trends in the tech industry.',
      imageUrl: '/images/technology.jpg', // Placeholder
    },
    {
      id: 5,
      title: 'Culinary Delights',
      description: 'Experience the rich flavors and exquisite presentation of gourmet cuisine.',
      imageUrl: '/images/food.jpg', // Placeholder
    },
  ];

  return (
    <div className="flex flex-col gap-6 p-6 w-full max-w-4xl">
      {cards.map((card) => (
        <div
          key={card.id}
          className="flex flex-col md:flex-row bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl border border-gray-200"
        >
          <div className="md:w-1/3 relative h-48 md:h-auto bg-gray-200">
            {/* Using a placeholder div instead of Next/Image if actual images are missing,
                but structure is prepared for Image component.
                For now, using a colored div to simulate image area. */}
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-300">
                <span className="text-sm">Image Placeholder</span>
            </div>
          </div>
          <div className="p-6 md:w-2/3 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
              <p className="text-gray-600 mb-4">{card.description}</p>
            </div>
            <div className="flex justify-end">
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition duration-300">
                Read More
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ModernCardList;
