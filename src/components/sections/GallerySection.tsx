import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Play } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Import images
import photo1 from "@/assets/gallery/photo-1.jpg";
import photo2 from "@/assets/gallery/photo-2.jpg";
import photo3 from "@/assets/gallery/photo-3.jpg";
import photo4 from "@/assets/gallery/photo-4.jpg";
import photo5 from "@/assets/gallery/photo-5.jpg";
import photo6 from "@/assets/gallery/photo-6.jpg";
import photo7 from "@/assets/gallery/photo-7.jpg";
import photo8 from "@/assets/gallery/photo-8.jpg";
import photo9 from "@/assets/gallery/photo-9.jpg";
import photo10 from "@/assets/gallery/photo-10.jpg";
import photo11 from "@/assets/gallery/photo-11.jpg";
import photo12 from "@/assets/gallery/photo-12.jpg";
import photo13 from "@/assets/gallery/photo-13.jpg";
import photo14 from "@/assets/gallery/photo-14.jpg";
import photo15 from "@/assets/gallery/photo-15.jpg";
import photo16 from "@/assets/gallery/photo-16.jpg";
import photo17 from "@/assets/gallery/photo-17.jpg";
import photo18 from "@/assets/gallery/photo-18.jpg";
import photo19 from "@/assets/gallery/photo-19.jpg";
import photo20 from "@/assets/gallery/photo-20.jpg";
import photo21 from "@/assets/gallery/photo-21.jpg";
import photo22 from "@/assets/gallery/photo-22.jpg";

// Import videos
import video1 from "@/assets/gallery/video-1.mp4";
import video2 from "@/assets/gallery/video-2.mp4";
import video3 from "@/assets/gallery/video-3.mp4";
import video4 from "@/assets/gallery/video-4.mp4";
import video5 from "@/assets/gallery/video-5.mp4";

// Import video posters (frame extraído de cada clip para no descargar el vídeo al cargar)
import poster1 from "@/assets/gallery/poster-1.jpg";
import poster2 from "@/assets/gallery/poster-2.jpg";
import poster3 from "@/assets/gallery/poster-3.jpg";
import poster4 from "@/assets/gallery/poster-4.jpg";
import poster5 from "@/assets/gallery/poster-5.jpg";

// Ordered: most eye-catching first (acrobatics, trophies, team)
const photos = [
  { src: photo17, alt: "Alumna de Evolut FitKid ejecutando una pirueta con traje rojo de competición" },
  { src: photo21, alt: "Niñas del equipo de competición de Evolut FitKid con sus medallas y trofeo" },
  { src: photo10, alt: "Belén, entrenadora de Evolut FitKid, recibiendo un diploma en el podio" },
  { src: photo16, alt: "Equipo de Evolut FitKid posando con la bandera del club" },
  { src: photo11, alt: "El equipo de Evolut FitKid abrazándose en el podio" },
  { src: photo19, alt: "Alumna de Evolut FitKid en pose acrobática con traje rojo" },
  { src: photo9, alt: "Alumnas de Evolut FitKid en el podio con los trajes de competición" },
  { src: photo18, alt: "Ejercicio de acrobacia en el suelo durante un entrenamiento de Evolut FitKid" },
  { src: photo5, alt: "Ceremonia de podio del equipo de Evolut FitKid" },
  { src: photo22, alt: "Grupo Premium de adultos de Evolut FitKid" },
  { src: photo8, alt: "Niña practicando flexibilidad con un split en la clase de FitKid" },
  { src: photo15, alt: "Felicitación entre equipos tras una competición de FitKid" },
  { src: photo6, alt: "Niñas del grupo Escuela de Evolut FitKid en fila" },
  { src: photo20, alt: "Entrega de diploma a las niñas de Evolut FitKid" },
  { src: photo14, alt: "Belén, entrenadora de Evolut FitKid, con una alumna en brazos" },
  { src: photo7, alt: "Abrazo del equipo de Evolut FitKid tras competir" },
  { src: photo12, alt: "Equipo de Evolut FitKid aplaudiendo a sus compañeras" },
  { src: photo13, alt: "Entrega de medalla a una alumna de Evolut FitKid" },
  { src: photo1, alt: "Clase de FitKid en Ventorro del Cano, Madrid" },
  { src: photo2, alt: "Alumnas de Evolut FitKid durante una sesión de entrenamiento" },
  { src: photo3, alt: "Trabajo de flexibilidad y fuerza en la escuela de FitKid" },
  { src: photo4, alt: "Alumna de Evolut FitKid practicando acrobacia en clase" },
];
const videos = [
  { src: video1, poster: poster1 },
  { src: video2, poster: poster2 },
  { src: video3, poster: poster3 },
  { src: video4, poster: poster4 },
  { src: video5, poster: poster5 },
];

const PhotoWithSkeleton = ({ src, alt }: { src: string; alt: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="aspect-square rounded-2xl overflow-hidden border border-border/30 relative bg-muted">
      {!isLoaded && (
        <Skeleton className="absolute inset-0 w-full h-full rounded-2xl" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "w-full h-full object-cover hover:scale-105 transition-all duration-500",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
};

const VideoWithSkeleton = ({ src, poster }: { src: string; poster: string }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="aspect-[9/16] rounded-2xl overflow-hidden border border-border/30 bg-muted relative">
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Skeleton className="absolute inset-0 w-full h-full rounded-2xl" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Play className="w-5 h-5 text-primary/50" />
            </div>
            <span className="text-xs text-muted-foreground">Cargando...</span>
          </div>
        </div>
      )}
      <video
        src={src}
        poster={poster}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-300",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        controls
        preload="none"
        playsInline
        muted
        onLoadedData={() => setIsLoaded(true)}
      />
    </div>
  );
};

export const GallerySection = () => {
  return (
    <section id="galeria" className="relative section-padding bg-card/30 scroll-mt-28">
      <div className="container max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Camera className="w-4 h-4" />
            Nuestra escuela en acción
          </span>
          <h2 className="heading-lg text-foreground">GALERÍA</h2>
        </motion.div>

        {/* Photos Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="px-12 mb-10"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {photos.map((photo, i) => (
                <CarouselItem key={i} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <PhotoWithSkeleton 
                    src={photo.src} 
                    alt={photo.alt} 
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-primary/30 text-primary hover:bg-primary/10" />
            <CarouselNext className="border-primary/30 text-primary hover:bg-primary/10" />
          </Carousel>
        </motion.div>

        {/* Videos Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-12"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {videos.map((video, i) => (
                <CarouselItem key={i} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                  <VideoWithSkeleton src={video.src} poster={video.poster} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-primary/30 text-primary hover:bg-primary/10" />
            <CarouselNext className="border-primary/30 text-primary hover:bg-primary/10" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};
