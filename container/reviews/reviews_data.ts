export interface Review {
  image: string;
  name: string;
  location: string;
  text: string;
}

export const reviews: Review[] = [
  { image: "/t2.jpg", name: "Ryan T.", location: "New York", text: "Professional, quick, and trustworthy. Studying became much smoother with online exam support, and it played a big role in enabling me to score more than I expected." },
  { image: "/t4.jpg", name: "Sophia L.", location: "Texas", text: "Awesome help and support! The team made my experience of writing the exam comfortable, anxiety-free, and hugely successful. Very satisfied." },
  { image: "/t1.jpg", name: "Michael R.", location: "Florida", text: "Was able to trust the experts, responded rapidly and safely. I got good marks thanks to them. Class Taker Service is by far the best online class support.!!!" },
  { image: "/t3.jpg", name: "Jessica M.", location: "California", text: "Class Taker Service is a great supplement for my online studies. I had trouble finishing my online course, but they provided great help. Thank you." },
];
