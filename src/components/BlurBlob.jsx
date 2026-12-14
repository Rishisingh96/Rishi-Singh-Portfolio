const BlurBlob = ({
  position = { top: "35%", left: "20%" },
  size = { width: "30%", height: "40%" },
}) => {
  const { top, left } = position;
  const { width, height } = size;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{
        top,
        left,
        width,
        height,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="w-full h-full bg-purple-500 rounded-full opacity-20 blur-3xl animate-blob" />
    </div>
  );
};

export default BlurBlob;
