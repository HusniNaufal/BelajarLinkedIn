import React from "react";

const TestimonialSection = ({ id }) => {
  const testimonials = [
    {
      id: 1,
      quote: "Setelah ikut kelas ini, profil LinkedIn saya jadi lebih profesional dan saya mulai mendapat tawaran wawancara.",
      author: "Andi, Mahasiswa UI",
    },
    {
      id: 2,
      quote: "Materi networking-nya sangat aplikatif. Saya jadi lebih percaya diri untuk memulai koneksi dengan para profesional.",
      author: "Siti, Fresh Graduate",
    },
    {
      id: 3,
      quote: "Kelas yang wajib diikuti siapa saja yang ingin serius membangun karir lewat LinkedIn. Sangat direkomendasikan!",
      author: "Budi, Career Shifter",
    },
  ];

  return (
    <section id={id} className="bg-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">What Our Alumni Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 p-8 rounded-lg border border-gray-200 flex flex-col">
              <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
              <p className="font-bold text-gray-800 text-right">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
