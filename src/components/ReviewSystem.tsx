import React, { useState } from 'react';
import { Star, ThumbsUp, Flag, Camera, Send } from 'lucide-react';

interface ReviewSystemProps {
  salonId: string;
  language: 'pt' | 'en';
}

const ReviewSystem: React.FC<ReviewSystemProps> = ({ salonId, language }) => {
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  const translations = {
    pt: {
      writeReview: 'Escrever Avaliação',
      yourRating: 'Sua Avaliação',
      addPhotos: 'Adicionar Fotos',
      shareExperience: 'Partilhe a sua experiência',
      submitReview: 'Enviar Avaliação',
      cancel: 'Cancelar',
      helpful: 'Útil',
      report: 'Reportar',
      verified: 'Verificado',
      ratingLabels: ['Terrível', 'Mau', 'Médio', 'Bom', 'Excelente']
    },
    en: {
      writeReview: 'Write Review',
      yourRating: 'Your Rating',
      addPhotos: 'Add Photos',
      shareExperience: 'Share your experience',
      submitReview: 'Submit Review',
      cancel: 'Cancel',
      helpful: 'Helpful',
      report: 'Report',
      verified: 'Verified',
      ratingLabels: ['Terrible', 'Bad', 'Average', 'Good', 'Excellent']
    }
  };

  const t = translations[language];

  const mockReviews = [
    {
      id: '1',
      userName: 'Maria Silva',
      userAvatar: null,
      rating: 5,
      date: '2025-01-15',
      text: 'Experiência fantástica! A Sofia é uma profissional incrível e o ambiente do salão é muito acolhedor. Recomendo vivamente!',
      photos: ['https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'],
      helpful: 12,
      verified: true,
      response: {
        text: 'Muito obrigada Maria! Foi um prazer cuidar de si. Esperamos vê-la em breve!',
        date: '2025-01-16'
      }
    },
    {
      id: '2',
      userName: 'João Costa',
      userAvatar: null,
      rating: 4,
      date: '2025-01-10',
      text: 'Bom serviço e preços justos. O corte ficou como eu queria.',
      photos: [],
      helpful: 8,
      verified: false
    }
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos(Array.from(e.target.files));
    }
  };

  const submitReview = () => {
    // Here you would submit to your API
    console.log({
      salonId,
      rating,
      text: reviewText,
      photos
    });
    setShowWriteReview(false);
    setRating(0);
    setReviewText('');
    setPhotos([]);
  };

  return (
    <div className="space-y-6">
      {/* Write Review Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-stone-900">Avaliações</h3>
        <button
          onClick={() => setShowWriteReview(true)}
          className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200"
        >
          {t.writeReview}
        </button>
      </div>

      {/* Write Review Form */}
      {showWriteReview && (
        <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
          <h4 className="font-semibold text-stone-900 mb-4">{t.writeReview}</h4>
          
          {/* Rating */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-stone-700 mb-2">
              {t.yourRating}
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= (hoverRating || rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
              {(hoverRating || rating) > 0 && (
                <span className="ml-2 text-sm text-stone-600">
                  {t.ratingLabels[(hoverRating || rating) - 1]}
                </span>
              )}
            </div>
          </div>

          {/* Review Text */}
          <div className="mb-4">
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder={t.shareExperience}
              rows={4}
              className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-transparent"
            />
          </div>

          {/* Photo Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-stone-700 mb-2">
              {t.addPhotos}
            </label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 px-4 py-2 border border-stone-300 rounded-lg cursor-pointer hover:bg-stone-50">
                <Camera className="h-4 w-4" />
                <span className="text-sm">{t.addPhotos}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photos.length > 0 && (
                <span className="text-sm text-stone-600">
                  {photos.length} foto(s) selecionada(s)
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={submitReview}
              disabled={rating === 0 || reviewText.trim() === ''}
              className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>{t.submitReview}</span>
            </button>
            <button
              onClick={() => setShowWriteReview(false)}
              className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 transition-colors duration-200"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <div key={review.id} className="border-b border-stone-200 pb-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-stone-600">
                  {review.userName.charAt(0)}
                </span>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-medium text-stone-900">{review.userName}</span>
                  {review.verified && (
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">
                      {t.verified}
                    </span>
                  )}
                  <div className="flex items-center">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-stone-500">{review.date}</span>
                </div>
                
                <p className="text-stone-700 mb-3">{review.text}</p>
                
                {review.photos.length > 0 && (
                  <div className="flex space-x-2 mb-3">
                    {review.photos.map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`Review photo ${index + 1}`}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}
                
                <div className="flex items-center space-x-4 text-sm">
                  <button className="flex items-center space-x-1 text-stone-600 hover:text-stone-800">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{t.helpful} ({review.helpful})</span>
                  </button>
                  <button className="flex items-center space-x-1 text-stone-600 hover:text-stone-800">
                    <Flag className="h-4 w-4" />
                    <span>{t.report}</span>
                  </button>
                </div>
                
                {review.response && (
                  <div className="mt-4 ml-4 p-4 bg-stone-50 rounded-lg border-l-4 border-stone-300">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-stone-900">Resposta do salão</span>
                      <span className="text-sm text-stone-500">{review.response.date}</span>
                    </div>
                    <p className="text-stone-700">{review.response.text}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSystem;