const Title = ({ title, description }) => {
  return (
    <div className="text-center mt-6 mb-10 px-4">
      <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-lg mx-auto text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {description}
        </p>
      )}
    </div>
  );
};

export default Title;
