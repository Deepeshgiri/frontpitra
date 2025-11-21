import { useState, useRef } from 'react'

export default function ImageUpload({ 
  images = [], 
  onImagesChange, 
  maxImages = 5, 
  label = "Images" 
}) {
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef()

  const handleFileSelect = (files) => {
    const newImages = Array.from(files).slice(0, maxImages - images.length)
    const imageUrls = newImages.map(file => ({
      file,
      url: URL.createObjectURL(file),
      isNew: true
    }))
    onImagesChange([...images, ...imageUrls])
  }

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index)
    onImagesChange(newImages)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const files = e.dataTransfer.files
    handleFileSelect(files)
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-charcoal mb-3">{label}</label>
      
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
          dragOver 
            ? 'border-gold bg-gold/5' 
            : 'border-sand hover:border-gold/50 hover:bg-sand/30'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="text-4xl mb-4">📸</div>
        <p className="text-charcoal font-medium mb-2">
          Drop images here or click to browse
        </p>
        <p className="text-neutral-600 text-sm">
          {images.length}/{maxImages} images • PNG, JPG up to 10MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square bg-sand rounded-xl overflow-hidden">
                <img
                  src={image.url || image.imageUrl}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); removeImage(index) }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                ×
              </button>
              {index === 0 && (
                <div className="absolute bottom-2 left-2 bg-gold text-white text-xs px-2 py-1 rounded-full">
                  Primary
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}