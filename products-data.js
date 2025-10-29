const products = [
  {
    id: 1,
    name: "Phân Bón Rác Rau",
    description:
      "Phân bón từ rác rau tươi, giàu nitơ và các chất hữu cơ. Giúp cải thiện độ phì của đất nhanh chóng, cung cấp dinh dưỡng toàn diện cho cây trồng.",
    price: 50000,
    image: "🥬",
    imageUrl: "/product-1-vegetable-waste.jpg",
    benefits: ["Giàu nitơ", "Phân hủy nhanh", "Tăng độ phì", "An toàn cho cây"],
    composition: ["Rau cải", "Cà chua", "Cà rốt", "Lá rau", "Chất hữu cơ"],
    usage:
      "Trộn vào đất hoặc rải lên bề mặt đất xung quanh cây. Tưới nước nhẹ để tăng tốc độ phân hủy.",
    dosage: "2-3 kg/m² cho đất bị thoái hóa, 1-2 kg/m² cho bảo trì hàng năm",
  },
  {
    id: 2,
    name: "Phân Bón Lá Cây",
    description:
      "Phân bón từ lá cây khô, cung cấp khoáng chất và hữu cơ. Lý tưởng cho các loại cây trồng, giúp giữ ẩm và phát triển vi sinh có lợi.",
    price: 45000,
    image: "🍂",
    imageUrl: "/product-2-leaf-fertilizer.jpg",
    benefits: [
      "Giàu khoáng chất",
      "Phân hủy chậm",
      "Giữ ẩm tốt",
      "Phát triển vi sinh",
    ],
    composition: ["Lá cây khô", "Lá cây rụng", "Chất hữu cơ", "Khoáng chất"],
    usage:
      "Trải đều lên bề mặt đất hoặc trộn vào lớp đất trên. Phù hợp với cây cảnh và cây trồng.",
    dosage: "1.5-2.5 kg/m² cho đất bị thoái hóa, 1 kg/m² cho bảo trì",
  },
  {
    id: 3,
    name: "Phân Bón Vỏ Trái Cây",
    description:
      "Phân bón từ vỏ trái cây, giàu kali và các chất dinh dưỡng. Tăng cường sức khỏe cây trồng, cải thiện chất lượng quả và hỗ trợ miễn dịch.",
    price: 55000,
    image: "🍊",
    imageUrl: "/product-3-fruit-peel.jpg",
    benefits: [
      "Giàu kali",
      "Tăng sức khỏe cây",
      "Cải thiện chất lượng quả",
      "Hỗ trợ miễn dịch",
    ],
    composition: ["Vỏ cam", "Vỏ chuối", "Vỏ táo", "Vỏ chanh", "Khoáng chất"],
    usage:
      "Trộn vào đất trước khi trồng cây hoặc rải xung quanh gốc cây. Tưới nước để tăng tốc độ phân hủy.",
    dosage: "2-3 kg/m² cho đất bị thoái hóa, 1-1.5 kg/m² cho bảo trì",
  },
  {
    id: 4,
    name: "Phân Bón Hỗn Hợp",
    description:
      "Hỗn hợp phân bón từ nhiều nguyên liệu tự nhiên khác nhau. Cung cấp đầy đủ dinh dưỡng cho đất, phục hồi nhanh chóng và hiệu quả cao.",
    price: 65000,
    image: "🌱",
    imageUrl: "/product-4-mixed-fertilizer.jpg",
    benefits: [
      "Cân bằng dinh dưỡng",
      "Phục hồi nhanh",
      "Đa năng",
      "Hiệu quả cao",
    ],
    composition: ["Rác rau", "Lá cây", "Vỏ trái cây", "Cỏ khô", "Chất hữu cơ"],
    usage:
      "Trộn vào đất hoặc rải lên bề mặt. Phù hợp với mọi loại cây trồng và đất bị thoái hóa.",
    dosage: "3-4 kg/m² cho đất bị thoái hóa, 1.5-2 kg/m² cho bảo trì",
  },
  {
    id: 5,
    name: "Phân Bón Cỏ Khô",
    description:
      "Phân bón từ cỏ khô, giàu chất hữu cơ. Giúp cải thiện cấu trúc đất, giữ ẩm tốt và giá rẻ, dễ sử dụng.",
    price: 40000,
    image: "🌾",
    imageUrl: "/product-5-grass-fertilizer.jpg",
    benefits: ["Giữ ẩm tốt", "Cải thiện cấu trúc", "Giá rẻ", "Dễ sử dụng"],
    composition: ["Cỏ khô", "Cỏ cắt", "Chất hữu cơ", "Sợi thực vật"],
    usage:
      "Trải đều lên bề mặt đất hoặc trộn vào đất. Giữ ẩm và cải thiện cấu trúc đất tốt.",
    dosage: "2-3 kg/m² cho đất bị thoái hóa, 1-1.5 kg/m² cho bảo trì",
  },
  {
    id: 6,
    name: "Phân Bón Thực Vật Hữu Cơ",
    description:
      "Phân bón từ thực vật hữu cơ khác nhau. Cung cấp các chất vi lượng cần thiết, phát triển toàn diện, an toàn và bền vững.",
    price: 60000,
    image: "🌿",
    imageUrl: "/product-6-plant-fertilizer.jpg",
    benefits: ["Chất vi lượng", "Phát triển toàn diện", "An toàn", "Bền vững"],
    composition: [
      "Thân cây",
      "Lá cây",
      "Hoa khô",
      "Chất hữu cơ",
      "Khoáng chất",
    ],
    usage:
      "Trộn vào đất hoặc rải xung quanh cây. Thích hợp cho cây cảnh, rau, hoa và cây ăn quả.",
    dosage: "2-3 kg/m² cho đất bị thoái hóa, 1-1.5 kg/m² cho bảo trì",
  },
];
