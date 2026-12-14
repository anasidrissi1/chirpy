interface PostImageProps {
    imageUrl: string;
  }
  
  export function PostImage({ imageUrl }: PostImageProps) {
    return (
      <img
        src={imageUrl}
        alt="Photographie illustrant la publication"
        className="post-image"
      />
    );
  }
  