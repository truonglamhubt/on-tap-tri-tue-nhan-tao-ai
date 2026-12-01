// Ngân hàng 170 câu hỏi Trắc nghiệm Trí tuệ Nhân tạo (AI)
// Giảng viên: Thạc sĩ - Nguyễn Trường Lâm
// Hướng dẫn sửa nhanh: Tìm số "id" câu hỏi -> sửa giá trị trong "answer" ("A"/"B"/"C"/"D") hoặc "explanation".

const QUESTIONS = [
  {
    "id": 1,
    "chapter": 1,
    "source_number": 1,
    "question": "Học tăng cường là gì?",
    "options": {
      "A": "Học từ dữ liệu đã gán nhãn.",
      "B": "Học thông qua tương tác với môi trường để tối đa hóa phần thưởng.",
      "C": "Học mà không cần bất kỳ phản hồi nào.",
      "D": "Học từ các tập dữ liệu lớn không nhãn."
    },
    "answer": "B",
    "explanation": "Học tăng cường (Reinforcement Learning) là phương pháp học máy trong đó tác nhân (agent) tương tác với môi trường và học cách ra quyết định tối ưu thông qua phần thưởng (reward) nhận được."
  },
  {
    "id": 2,
    "chapter": 1,
    "source_number": 2,
    "question": "Thành phần nào sau đây KHÔNG phải là một phần của hệ thống học tăng cường?",
    "options": {
      "A": "Agent (Tác nhân).",
      "B": "Environment (Môi trường).",
      "C": "Classifier (Bộ phân loại).",
      "D": "Reward (Phần thưởng)."
    },
    "answer": "C",
    "explanation": "Hệ thống học tăng cường gồm các thành phần cốt lõi: Agent (tác nhân), Environment (môi trường), State (trạng thái), Action (hành động) và Reward (phần thưởng). Classifier (bộ phân loại) thuộc học có giám sát."
  },
  {
    "id": 3,
    "chapter": 1,
    "source_number": 3,
    "question": "Trong học tăng cường, “chính sách” (policy) là gì?",
    "options": {
      "A": "Quy tắc chọn hành động tại mỗi trạng thái.",
      "B": "Cách tính phần thưởng.",
      "C": "Cách đo lường độ chính xác của mô hình.",
      "D": "Tập dữ liệu huấn luyện."
    },
    "answer": "A",
    "explanation": "Chính sách (Policy) là chiến lược hoặc quy tắc ánh xạ từ trạng thái hiện tại sang hành động mà tác nhân nên thực hiện."
  },
  {
    "id": 4,
    "chapter": 1,
    "source_number": 4,
    "question": "Phần thưởng trong RL có ý nghĩa gì?",
    "options": {
      "A": "Đánh giá chất lượng mô hình.",
      "B": "Số tiền mô hình kiếm được.",
      "C": "Phản hồi từ môi trường giúp tác nhân học cách tối ưu hành vi.",
      "D": "Số lượng dữ liệu mà mô hình cần học."
    },
    "answer": "C",
    "explanation": "Phần thưởng (Reward) là tín hiệu phản hồi từ môi trường sau mỗi hành động, giúp tác nhân biết hành vi đó tốt hay xấu để tối ưu hóa chiến lược."
  },
  {
    "id": 5,
    "chapter": 1,
    "source_number": 5,
    "question": "Thuật ngữ \"hàm giá trị\" (value function) thể hiện điều gì?",
    "options": {
      "A": "Tổng giá trị của tất cả hành động.",
      "B": "Giá trị kỳ vọng của phần thưởng nếu theo một chính sách.",
      "C": "Giá trị tối đa của trạng thái ban đầu.",
      "D": "Mức độ chính xác của mô hình."
    },
    "answer": "B",
    "explanation": "Hàm giá trị (Value function) ước lượng tổng phần thưởng kỳ vọng trong tương lai mà tác nhân có thể đạt được nếu đi theo một chính sách cụ thể."
  },
  {
    "id": 6,
    "chapter": 1,
    "source_number": 6,
    "question": "Q-learning là một thuật toán học tăng cường.",
    "options": {
      "A": "Dựa trên mô hình.",
      "B": "Không dựa trên mô hình (model-free).",
      "C": "Dựa trên phân cụm.",
      "D": "Có giám sát."
    },
    "answer": "B",
    "explanation": "Q-learning là thuật toán học tăng cường không dựa trên mô hình (model-free), học trực tiếp giá trị hành động Q(s, a) mà không cần biết trước mô hình chuyển trạng thái của môi trường."
  },
  {
    "id": 7,
    "chapter": 1,
    "source_number": 7,
    "question": "Chiến lược \"epsilon-greedy\" trong RL được dùng để:",
    "options": {
      "A": "Cân bằng giữa khai thác (exploitation) và khám phá (exploration). tốc độ hội tụ.",
      "B": "Chọn hành động ngẫu nhiên hoàn toàn.",
      "C": "Tránh phần thưởng âm."
    },
    "answer": "A",
    "explanation": "Chiến lược epsilon-greedy chọn hành động ngẫu nhiên với xác suất epsilon (khám phá - exploration) và chọn hành động tốt nhất hiện tại với xác suất 1 - epsilon (khai thác - exploitation)."
  },
  {
    "id": 8,
    "chapter": 1,
    "source_number": 8,
    "question": "Mối quan hệ giữa agent và environment trong RL là:",
    "options": {
      "A": "Agent gửi phần thưởng, environment ra quyết định.",
      "B": "Environment huấn luyện agent.",
      "C": "Không có mối quan hệ nào.",
      "D": "Agent ra hành động, nhận trạng thái và phần thưởng từ environment."
    },
    "answer": "D",
    "explanation": "Trong vòng lặp RL, Agent thực hiện hành động lên Environment, sau đó Environment trả về trạng thái mới và phần thưởng tương ứng."
  },
  {
    "id": 9,
    "chapter": 1,
    "source_number": 9,
    "question": "Chọn phát biểu đúng về học tăng cường sâu (Deep RL):",
    "options": {
      "A": "Sử dụng mạng nơ-ron để học chính sách hoặc giá trị.",
      "B": "Không sử dụng bất kỳ mô hình học máy nào.",
      "C": "Không áp dụng được vào trò chơi hoặc robot.",
      "D": "Chỉ dùng trong thị giác máy tính."
    },
    "answer": "A",
    "explanation": "Deep RL kết hợp học tăng cường với mạng nơ-ron sâu (Deep Neural Networks) để xấp xỉ hàm giá trị hoặc chính sách cho các bài toán có không gian trạng thái lớn."
  },
  {
    "id": 10,
    "chapter": 1,
    "source_number": 10,
    "question": "Mạng nơ-ron nhân tạo (ANN) mô phỏng theo cấu trúc nào của con người?",
    "options": {
      "A": "Bộ xương.",
      "B": "Hệ thần kinh.",
      "C": "Hệ tuần hoàn.",
      "D": "Hệ tiêu hóa."
    },
    "answer": "B",
    "explanation": "Mạng nơ-ron nhân tạo (ANN) được lấy cảm hứng từ cấu trúc và cơ chế truyền tín hiệu của hệ thần kinh (não bộ) con người."
  },
  {
    "id": 11,
    "chapter": 1,
    "source_number": 11,
    "question": "Thành phần cơ bản nhất của mạng nơ-ron là gì?",
    "options": {
      "A": "Tập dữ liệu.",
      "B": "Hàm mất mát.",
      "C": "Nơ-ron nhân tạo (perceptron).",
      "D": "Mạng hồi tiếp."
    },
    "answer": "C",
    "explanation": "Nơ-ron nhân tạo (perceptron) là đơn vị tính toán cơ bản nhất của mạng nơ-ron, nhận đầu vào, nhân trọng số và đưa qua hàm kích hoạt."
  },
  {
    "id": 12,
    "chapter": 1,
    "source_number": 12,
    "question": "Lớp nào sau đây không thay đổi kích thước dữ liệu đầu ra?",
    "options": {
      "A": "Lớp ẩn (hidden layer).",
      "B": "Lớp đầu vào (input layer).",
      "C": "Lớp đầu ra (output layer).",
      "D": "Cả ba đều có thể thay đổi kích thước."
    },
    "answer": "B",
    "explanation": "Lớp đầu vào (input layer) chỉ có nhiệm vụ tiếp nhận và truyền dữ liệu thô vào mạng nên không làm thay đổi kích thước dữ liệu đầu vào."
  },
  {
    "id": 13,
    "chapter": 1,
    "source_number": 13,
    "question": "Hàm kích hoạt (activation function) có tác dụng gì trong ANN?",
    "options": {
      "A": "Tăng tốc độ tính toán.",
      "B": "Tạo ra tính phi tuyến.",
      "C": "Giảm số lượng nơ-ron.",
      "D": "Giảm độ phức tạp mô hình."
    },
    "answer": "B",
    "explanation": "Hàm kích hoạt (activation function) đưa tính phi tuyến vào mạng nơ-ron, giúp mạng có thể học được các mối quan hệ phức tạp thay vì chỉ là phép biến đổi tuyến tính."
  },
  {
    "id": 14,
    "chapter": 1,
    "source_number": 14,
    "question": "Hàm kích hoạt phổ biến nào sau đây thường dùng trong mạng sâu?",
    "options": {
      "A": "Linear.",
      "B": "Sigmoid.",
      "C": "ReLU.",
      "D": "Logarithmic."
    },
    "answer": "C",
    "explanation": "ReLU (Rectified Linear Unit) là hàm kích hoạt phổ biến nhất trong mạng nơ-ron sâu nhờ tính toán nhanh và giảm thiểu vấn đề triệt tiêu đạo hàm (vanishing gradient)."
  },
  {
    "id": 15,
    "chapter": 1,
    "source_number": 15,
    "question": "Quá trình “lan truyền ngược” (backpropagation) dùng để:",
    "options": {
      "A": "Cập nhật trọng số của mạng nơ-ron.",
      "B": "Giảm số lượng lớp.",
      "C": "Tăng tốc độ học.",
      "D": "Phân loại đầu ra."
    },
    "answer": "A",
    "explanation": "Lan truyền ngược (backpropagation) tính toán gradient của hàm mất mát theo từng trọng số để cập nhật và tối ưu trọng số của mạng."
  },
  {
    "id": 16,
    "chapter": 1,
    "source_number": 16,
    "question": "Thành phần nào điều chỉnh mức độ học của mô hình?",
    "options": {
      "A": "Epoch.",
      "B": "Learning rate.",
      "C": "Batch size.",
      "D": "Activation function."
    },
    "answer": "B",
    "explanation": "Learning rate (tốc độ học) là siêu tham số quyết định kích thước bước cập nhật trọng số trong mỗi lần tối ưu."
  },
  {
    "id": 17,
    "chapter": 1,
    "source_number": 17,
    "question": "Overfitting xảy ra khi nào?",
    "options": {
      "A": "Mô hình học quá tốt dữ liệu huấn luyện nhưng kém dữ liệu mới.",
      "B": "Mô hình không thể học.",
      "C": "Mô hình học quá ít.",
      "D": "Mô hình dự đoán hoàn hảo mọi trường hợp."
    },
    "answer": "A",
    "explanation": "Overfitting (quá khớp) xảy ra khi mô hình học quá kỹ các chi tiết và nhiễu trong tập huấn luyện nhưng lại dự đoán kém trên dữ liệu mới chưa từng thấy."
  },
  {
    "id": 18,
    "chapter": 1,
    "source_number": 18,
    "question": "Tập dữ liệu validation dùng để:",
    "options": {
      "A": "Huấn luyện mô hình",
      "B": "Kiểm tra sau khi huấn luyện",
      "C": "Điều chỉnh siêu tham số và đánh giá mô hình trong quá trình huấn luyện",
      "D": "Không có tác dụng gì"
    },
    "answer": "C",
    "explanation": "Tập validation được tách ra để đánh giá hiệu năng mô hình trong quá trình huấn luyện và tinh chỉnh các siêu tham số (hyperparameters)."
  },
  {
    "id": 19,
    "chapter": 1,
    "source_number": 19,
    "question": "Nếu ANN có quá nhiều lớp và nơ-ron, có thể gặp vấn đề gì?",
    "options": {
      "A": "Underfitting",
      "B": "Mô hình sẽ bị lỗi ngay lập tức",
      "C": "Mô hình học nhanh hơn.",
      "D": "Dễ bị overfitting và tốn tài nguyên."
    },
    "answer": "D",
    "explanation": "Mạng quá nhiều lớp và nơ-ron có quá nhiều tham số, dễ học thuộc dữ liệu huấn luyện (overfitting) và tiêu tốn nhiều tài nguyên tính toán."
  },
  {
    "id": 20,
    "chapter": 1,
    "source_number": 20,
    "question": "Học máy bán giám sát là gì?",
    "options": {
      "A": "Học từ dữ liệu hoàn toàn có nhãn.",
      "B": "Học từ dữ liệu hoàn toàn không có nhãn.",
      "C": "Học từ cả dữ liệu có nhãn và không nhãn.",
      "D": "Học bằng cách thử và sai."
    },
    "answer": "C",
    "explanation": "Học bán giám sát (Semi-supervised learning) kết hợp cả một lượng nhỏ dữ liệu có nhãn và một lượng lớn dữ liệu chưa gán nhãn để huấn luyện mô hình."
  },
  {
    "id": 21,
    "chapter": 1,
    "source_number": 21,
    "question": "Điều gì khiến học bán giám sát khác học có giám sát?",
    "options": {
      "A": "Không cần dữ liệu.",
      "B": "Sử dụng ít dữ liệu có nhãn và nhiều dữ liệu không nhãn.",
      "C": "Chỉ dùng dữ liệu không nhãn.",
      "D": "Không có thuật toán cụ thể."
    },
    "answer": "B",
    "explanation": "Khác với học có giám sát (cần toàn bộ dữ liệu có nhãn), học bán giám sát chỉ cần ít dữ liệu có nhãn kết hợp với nhiều dữ liệu không nhãn."
  },
  {
    "id": 22,
    "chapter": 1,
    "source_number": 22,
    "question": "Lợi ích chính của học bán giám sát là gì?",
    "options": {
      "A": "Không cần tính toán nhiều.",
      "B": "Không cần dữ liệu.",
      "C": "Tận dụng dữ liệu không nhãn để tăng hiệu suất mà không tốn nhiều chi phí gán nhãn.",
      "D": "Dễ thực hiện hơn học không giám sát."
    },
    "answer": "C",
    "explanation": "Việc gán nhãn dữ liệu rất tốn kém thời gian và chi phí; học bán giám sát tận dụng dữ liệu không nhãn sẵn có để nâng cao độ chính xác mô hình."
  },
  {
    "id": 23,
    "chapter": 1,
    "source_number": 23,
    "question": "Dữ liệu không nhãn trong học bán giám sát có vai trò:",
    "options": {
      "A": "Vô dụng, chỉ để lưu trữ.",
      "B": "Làm tăng sai số.",
      "C": "Để thay thế dữ liệu có nhãn.",
      "D": "Giúp cải thiện mô hình bằng cách học cấu trúc phân bố."
    },
    "answer": "D",
    "explanation": "Dữ liệu không nhãn cung cấp thông tin về cấu trúc phân bố của dữ liệu, giúp mô hình xác định ranh giới phân lớp chính xác hơn."
  },
  {
    "id": 24,
    "chapter": 1,
    "source_number": 24,
    "question": "Học bán giám sát thường được sử dụng trong lĩnh vực nào?",
    "options": {
      "A": "Nhận dạng hình ảnh, nhận dạng giọng nói.",
      "B": "Giải phương trình.",
      "C": "Tính diện tích hình học.",
      "D": "Xử lý số học trong bảng tính."
    },
    "answer": "A",
    "explanation": "Nhận dạng hình ảnh và giọng nói thường có kho dữ liệu khổng lồ nhưng ít nhãn, nên rất phù hợp với học bán giám sát."
  },
  {
    "id": 25,
    "chapter": 1,
    "source_number": 25,
    "question": "Kỹ thuật nào sau đây phổ biến trong học bán giám sát?",
    "options": {
      "A": "Self-training.",
      "B": "Gradient boosting.",
      "C": "Backpropagation.",
      "D": "Stochastic descent."
    },
    "answer": "A",
    "explanation": "Self-training (tự huấn luyện) là kỹ thuật kinh điển trong học bán giám sát, dùng mô hình ban đầu để tạo nhãn giả cho dữ liệu chưa gán nhãn."
  },
  {
    "id": 26,
    "chapter": 1,
    "source_number": 26,
    "question": "Trong học bán giám sát, mô hình ban đầu được huấn luyện trên dữ liệu nào?",
    "options": {
      "A": "Dữ liệu không nhãn.",
      "B": "Cả 2 loại cùng lúc.",
      "C": "Dữ liệu có nhãn.",
      "D": "Dữ liệu kiểm tra."
    },
    "answer": "C",
    "explanation": "Trong học bán giám sát, mô hình luôn được huấn luyện bước đầu trên tập dữ liệu có nhãn để có nền tảng dự đoán ban đầu."
  },
  {
    "id": 27,
    "chapter": 1,
    "source_number": 27,
    "question": "Self-training là kỹ thuật như thế nào?",
    "options": {
      "A": "Sử dụng mô hình học từ dữ liệu không nhãn.",
      "B": "Gán nhãn giả cho dữ liệu không nhãn bằng chính mô hình hiện tại.",
      "C": "Không cần mô hình ban đầu.",
      "D": "Học bằng cách lặp lại dữ liệu."
    },
    "answer": "B",
    "explanation": "Self-training dùng mô hình hiện tại dự đoán trên dữ liệu không nhãn, chọn những mẫu có độ tin cậy cao để gán nhãn giả và bổ sung vào tập huấn luyện."
  },
  {
    "id": 28,
    "chapter": 1,
    "source_number": 28,
    "question": "Co-training trong học bán giám sát hoạt động thế nào?",
    "options": {
      "A": "Hai mô hình học song song, mỗi mô hình học từ một phần đặc trưng khác nhau.",
      "B": "Một mô hình học cả có nhãn và không nhãn cùng lúc.",
      "C": "Mô hình không sử dụng bất kỳ dữ liệu có nhãn nào.",
      "D": "Mô hình chính học và truyền kiến thức cho mô hình phụ."
    },
    "answer": "A",
    "explanation": "Co-training sử dụng hai mô hình học song song trên hai góc nhìn (tập đặc trưng) khác nhau của dữ liệu và bổ trợ nhãn giả cho nhau."
  },
  {
    "id": 29,
    "chapter": 1,
    "source_number": 29,
    "question": "Điều kiện giúp học bán giám sát hoạt động hiệu quả nhất là:",
    "options": {
      "A": "Dữ liệu không nhãn giống hoàn toàn dữ liệu có nhãn.",
      "B": "Dữ liệu không nhãn có cấu trúc tương tự và hỗ trợ phân tách tốt các lớp.",
      "C": "Không cần quan tâm đến phân bố dữ liệu.",
      "D": "Sử dụng càng nhiều mô hình càng tốt."
    },
    "answer": "B",
    "explanation": "Học bán giám sát chỉ hiệu quả khi dữ liệu không nhãn có cùng phân bố và cấu trúc cụm giúp hỗ trợ phân tách các lớp rõ ràng hơn."
  },
  {
    "id": 30,
    "chapter": 1,
    "source_number": 30,
    "question": "Khái niệm \"Trí tuệ nhân tạo\" (Artificial Intelligence) lần đầu tiên được đề xuất tại hội nghị nào?",
    "options": {
      "A": "Hội nghị Dartmouth năm 1956",
      "B": "Hội nghị Turing năm 1950",
      "C": "Hội nghị Loebner năm 1990",
      "D": "Hội nghị Asilomar năm 1974"
    },
    "answer": "A",
    "explanation": "Thuật ngữ 'Artificial Intelligence' lần đầu tiên được chính thức đề xuất tại Hội nghị Dartmouth mùa hè năm 1956."
  },
  {
    "id": 31,
    "chapter": 1,
    "source_number": 31,
    "question": "Ai được coi là người đặt nền móng cho lĩnh vực Trí tuệ nhân tạo và đưa ra thuật ngữ \"Trí tuệ nhân tạo\"?",
    "options": {
      "A": "Alan Turing",
      "B": "John McCarthy",
      "C": "Marvin Minsky",
      "D": "Allen Newell"
    },
    "answer": "B",
    "explanation": "John McCarthy là người đưa ra thuật ngữ 'Trí tuệ nhân tạo' (AI) và là một trong những cha đẻ đặt nền móng cho lĩnh vực này."
  },
  {
    "id": 32,
    "chapter": 1,
    "source_number": 32,
    "question": "Mục tiêu chính của AI là gì?",
    "options": {
      "A": "Tạo ra các hệ thống máy tính có khả năng làm mọi thứ nhanh hơn con người.",
      "B": "Tạo ra các hệ thống máy tính có khả năng thực hiện các công việc trí tuệ của con người.",
      "C": "Tạo ra các hệ thống máy tính có thể thay thế hoàn toàn con người.",
      "D": "Tạo ra các hệ thống máy tính có thể chơi các trò chơi điện tử giỏi hơn con người."
    },
    "answer": "B",
    "explanation": "Mục tiêu cốt lõi của AI là xây dựng các hệ thống máy tính có khả năng thực hiện những tác vụ đòi hỏi trí tuệ như con người (học tập, suy luận, nhận thức)."
  },
  {
    "id": 33,
    "chapter": 1,
    "source_number": 33,
    "question": "Lĩnh vực nào sau đây không phải là một nhánh của AI?",
    "options": {
      "A": "Học máy (Machine Learning)",
      "B": "Thị giác máy tính (Computer Vision)",
      "C": "Xử lý ngôn ngữ tự nhiên (Natural Language Processing)",
      "D": "Lập trình web (Web Development)"
    },
    "answer": "D",
    "explanation": "Học máy, Thị giác máy tính và Xử lý ngôn ngữ tự nhiên đều là các nhánh của AI; còn Lập trình web là lĩnh vực phát triển phần mềm web."
  },
  {
    "id": 34,
    "chapter": 1,
    "source_number": 34,
    "question": "Điều nào sau đây có thể cải thiện hiệu suất của một tác nhân AI?",
    "options": {
      "A": "Nhận thức",
      "B": "Học tập",
      "C": "Quan sát",
      "D": "Tất cả các phương án trên"
    },
    "answer": "D",
    "explanation": "Hiệu suất của tác nhân AI được cải thiện thông qua cả nhận thức (perception), học tập (learning) và quan sát (observation) môi trường."
  },
  {
    "id": 35,
    "chapter": 1,
    "source_number": 35,
    "question": "Mùa đông AI (AI winter) là thuật ngữ chỉ giai đoạn nào trong lịch sử AI?",
    "options": {
      "A": "Giai đoạn phát triển mạnh mẽ và đạt được nhiều thành tựu đáng kể.",
      "B": "Giai đoạn suy giảm sự quan tâm và tài trợ cho nghiên cứu AI do những kỳ vọng không thực tế.",
      "C": "Giai đoạn bùng nổ các ứng dụng AI trong đời sống.",
      "D": "Giai đoạn tập trung nghiên cứu các thuật toán học máy."
    },
    "answer": "B",
    "explanation": "Mùa đông AI (AI winter) chỉ các giai đoạn trong lịch sử khi sự quan tâm và nguồn tài trợ cho AI sụt giảm mạnh do công nghệ chưa đáp ứng được kỳ vọng quá cao."
  },
  {
    "id": 36,
    "chapter": 1,
    "source_number": 36,
    "question": "Các thành phần cốt lõi của một hệ thống AI là gì?",
    "options": {
      "A": "Dữ liệu, con người, phần cứng, phần mềm",
      "B": "Dữ liệu, con người, phần cứng",
      "C": "Dữ liệu, con người, phần mềm .",
      "D": "Dữ liệu, con người, phần cứng, phần mềm, quy trình"
    },
    "answer": "D",
    "explanation": "Một hệ thống AI hoàn chỉnh trong thực tế bao gồm 5 thành phần cốt lõi: Dữ liệu, Con người, Phần cứng, Phần mềm và Quy trình vận hành."
  },
  {
    "id": 37,
    "chapter": 1,
    "source_number": 37,
    "question": "Lý thuyết được áp dụng trong Trí tuệ nhân tạo nhiều nhất là:",
    "options": {
      "A": "Lý thuyêt giải bài toán và suy diễn thông minh",
      "B": "Lý thuyết biễu diễn tri thức và hệ chuyên gia.",
      "C": "Lý thuyết nhận dạng và xử lý tiếng nói.",
      "D": "Lý thuyết tìm kiếm may rủi."
    },
    "answer": "B",
    "explanation": "Lý thuyết biểu diễn tri thức và hệ chuyên gia là nền tảng kinh điển được ứng dụng rộng rãi trong lịch sử phát triển Trí tuệ nhân tạo."
  },
  {
    "id": 38,
    "chapter": 1,
    "source_number": 38,
    "question": "Chương trình chơi cờ vua tự động được tạo ra bởi IBM, có tên là gì?",
    "options": {
      "A": "Deep Yellow.",
      "B": "Deep Green.",
      "C": "Deep Blue.",
      "D": "Deem Black."
    },
    "answer": "C",
    "explanation": "Deep Blue là siêu máy tính chơi cờ vua của IBM, nổi tiếng khi đánh bại đương kim vô địch thế giới Garry Kasparov năm 1997."
  },
  {
    "id": 39,
    "chapter": 1,
    "source_number": 39,
    "question": "IBM Watson (2006) là sản phẩm Trí tuệ nhân tạo sử dụng công nghệ nào sau đây là chính?",
    "options": {
      "A": "Văn bản (text).",
      "B": "Ngôn ngữ tự nhiên.",
      "C": "Hình ảnh (Computer vision).",
      "D": "Robotic."
    },
    "answer": "B",
    "explanation": "IBM Watson nổi bật với khả năng xử lý ngôn ngữ tự nhiên (NLP) để hiểu câu hỏi và tìm câu trả lời từ kho dữ liệu văn bản khổng lồ."
  },
  {
    "id": 40,
    "chapter": 1,
    "source_number": 40,
    "question": "Học máy là gì?",
    "options": {
      "A": "Là một tập con của trí tuệ nhân tạo, sử dụng neural networks để giải quyết các vấn đề phức tạp.",
      "B": "Là một lĩnh khoa học rộng lớn giúp máy móc bắt chước hành vi của con người.",
      "C": "Là một tập con của trí tuệ nhân tạo, liên quan đến lĩnh vực nghiên cứu nhằm giúp máy tính có khả năng tự động học bằng cách cung cấp dữ liệu cho nó mà không cần lập trình cụ thể.",
      "D": "Là một tập con của trí tuệ nhân tạo, liên quan đến lĩnh vực nghiên cứu nhằm giúp máy tính bắt chước hành vi của con người."
    },
    "answer": "C",
    "explanation": "Học máy (Machine Learning) là một nhánh của AI giúp máy tính tự động học các quy luật từ dữ liệu mà không cần lập trình tường minh từng quy tắc."
  },
  {
    "id": 41,
    "chapter": 1,
    "source_number": 41,
    "question": "Hạn chế của Machine Learning.",
    "options": {
      "A": "Không có khả năng sử dụng các thuật toán để phân tích những thông tin có liên quan.",
      "B": "Không có khả năng xử lý dữ liệu với số chiều lớn.",
      "C": "Không được huấn luyện.",
      "D": "Không có khả năng đưa ra quyết định."
    },
    "answer": "B",
    "explanation": "Các thuật toán học máy truyền thống thường gặp hạn chế 'lời nguyền số chiều' khi phải xử lý dữ liệu có số chiều quá lớn (so với Deep Learning)."
  },
  {
    "id": 42,
    "chapter": 1,
    "source_number": 42,
    "question": "Các bước xây dựng mô hình học máy.",
    "options": {
      "A": "Thu thập dữ liệu, chuẩn bị dữ liệu, lựa chọn mô hình, huấn luyện mô hình, đánh giá mô hình, thay đổi tham số, áp dụng mô hình.",
      "B": "Thu thập dữ liệu, chuẩn bị dữ liệu, đánh giá mô hình, thay đổi tham số, áp dụng mô hình.",
      "C": "Thu thập dữ liệu, chuẩn bị dữ liệu, lựa chọn mô hình, huấn luyện mô hình, đánh giá mô hình.",
      "D": "Lựa chọn mô hình, huấn luyện mô hình, đánh giá mô hình, thay đổi tham số, áp dụng mô hình."
    },
    "answer": "A",
    "explanation": "Quy trình chuẩn xây dựng mô hình học máy gồm đầy đủ 7 bước: Thu thập dữ liệu → Chuẩn bị dữ liệu → Lựa chọn mô hình → Huấn luyện → Đánh giá → Điều chỉnh tham số → Áp dụng."
  },
  {
    "id": 43,
    "chapter": 1,
    "source_number": 43,
    "question": "Mục đích chính của học máy là gì?",
    "options": {
      "A": "Lập trình máy tính để thực hiện các nhiệm vụ cụ thể.",
      "B": "Huấn luyện máy tính để tự học từ dữ liệu.",
      "C": "Tạo ra máy tính có trí tuệ nhân tạo.",
      "D": "Tối ưu hóa các thuật toán máy học."
    },
    "answer": "B",
    "explanation": "Mục đích cốt lõi của học máy là huấn luyện máy tính tự rút ra tri thức và quy luật từ dữ liệu."
  },
  {
    "id": 44,
    "chapter": 1,
    "source_number": 44,
    "question": "Thuật ngữ “Neural network” trong học máy thường được sử dụng để chỉ:",
    "options": {
      "A": "Một loại thuật toán tối ưu hóa",
      "B": "Một phương pháp tính toán biểu diễn các tầng xử lý thông tin.",
      "C": "Một loại hàm kích hoạt.",
      "D": "Một phương pháp gom nhóm dữ liệu."
    },
    "answer": "B",
    "explanation": "Neural network (mạng nơ-ron) là mô hình tính toán gồm nhiều tầng (layers) kết nối với nhau để xử lý và trích xuất thông tin."
  },
  {
    "id": 45,
    "chapter": 1,
    "source_number": 45,
    "question": "Những bài toán nào sau đây thường dùng Học máy để giải quyết.",
    "options": {
      "A": "Tìm đường đi ngắn nhất.",
      "B": "Tìm giá trị nhỏ nhất của hàm số.",
      "C": "Dự báo thời tiết.",
      "D": "Tất cả các phương án trên."
    },
    "answer": "D",
    "explanation": "Học máy và các phương pháp AI có thể được ứng dụng trong nhiều lớp bài toán như tối ưu hóa, tìm đường và dự báo thời tiết."
  },
  {
    "id": 46,
    "chapter": 1,
    "source_number": 46,
    "question": "Mục tiêu chính của học máy là gì?",
    "options": {
      "A": "Cho phép máy tính học dữ liệu.",
      "B": "Để tự động hóa các tác vụ thủ công.",
      "C": "Để làm cho máy tính thông minh hơn.",
      "D": "Để tạo ra những cỗ máy có khả năng tự nhận thức."
    },
    "answer": "A",
    "explanation": "Mục tiêu chính của học máy là cho phép máy tính tự học từ dữ liệu để đưa ra dự đoán hoặc quyết định."
  },
  {
    "id": 47,
    "chapter": 1,
    "source_number": 47,
    "question": "Học máy có giám sát là gì?",
    "options": {
      "A": "Là thuật toán dự đoán một dữ liệu mới chưa được gán nhãn dựa trên tập dữ liệu huấn luyện.",
      "B": "Là học thuộc các mẫu dữ liệu, sử dụng một phép đo độ tương đồng để so sánh với dữ liệu đã học.",
      "C": "Là thuật toán dự đoán nhãn của một dữ liệu mới dựa trên tập dữ liệu huấn luyện chưa được gán nhãn.",
      "D": "Là thuật toán dự đoán một dữ liệu mới đã được gán nhãn dựa trên tập dữ liệu huấn luyện."
    },
    "answer": "D",
    "explanation": "Theo đáp án chuẩn giảng viên đã hiệu chỉnh, học máy có giám sát sử dụng tập dữ liệu huấn luyện có nhãn để dự đoán đầu ra tương ứng cho dữ liệu mới."
  },
  {
    "id": 48,
    "chapter": 1,
    "source_number": 48,
    "question": "Học máy không giám sát là gì?",
    "options": {
      "A": "Là học thuộc các mẫu dữ liệu, sử dụng một phép đo độ tương đồng để so sánh với dữ liệu đã học.",
      "B": "Là thuật toán dự đoán nhãn của một dữ liệu mới dựa trên tập dữ liệu huấn luyện chưa được gán nhãn.",
      "C": "Là thuật toán dự đoán nhãn của một dữ liệu mới dựa trên tập dữ liệu huấn luyện đã được gán nhãn.",
      "D": "Là thuật toán dự đoán một dữ liệu mới đã được gán nhãn dựa trên tập dữ liệu huấn luyện."
    },
    "answer": "B",
    "explanation": "Học máy không giám sát làm việc trên tập dữ liệu huấn luyện chưa được gán nhãn để tự tìm ra cấu trúc, nhóm hoặc quy luật ẩn."
  },
  {
    "id": 49,
    "chapter": 1,
    "source_number": 49,
    "question": "Học máy có giám sát sử dụng cho các bài toán nào?",
    "options": {
      "A": "Bài toán phân lớp Classification.",
      "B": "Bài toán hồi quy Regression.",
      "C": "Bài toán tối ưu.",
      "D": "Bài toán phân lớp Classification và bài toán hồi quy Regression."
    },
    "answer": "D",
    "explanation": "Học máy có giám sát được chia thành hai nhóm bài toán chính: Phân lớp (Classification - đầu ra rời rạc) và Hồi quy (Regression - đầu ra liên tục)."
  },
  {
    "id": 50,
    "chapter": 1,
    "source_number": 50,
    "question": "Các ứng dụng thực tiễn của Học máy có giám sát?",
    "options": {
      "A": "Lọc thư rác.",
      "B": "Phân loại các trang web.",
      "C": "Phát hiện tấn công mạng.",
      "D": "Tất cả các phương án trên."
    },
    "answer": "D",
    "explanation": "Lọc thư rác, phân loại trang web và phát hiện tấn công mạng đều là các bài toán phân loại tiêu biểu của học máy có giám sát."
  },
  {
    "id": 51,
    "chapter": 1,
    "source_number": 51,
    "question": "Khi nào cần sử dụng Học máy không giám sát?",
    "options": {
      "A": "Khi cần phân loại dữ liệu thành các nhóm khác nhau",
      "B": "Khi có nhãn cho tất cả dữ liệu",
      "C": "Khi mô hình cần được huấn luyện thông qua thưởng phạt.",
      "D": "Khi đã biết kết quả dự đoán."
    },
    "answer": "A",
    "explanation": "Học máy không giám sát (như phân cụm - Clustering) được dùng khi cần tự động chia dữ liệu chưa có nhãn thành các nhóm có đặc điểm tương đồng."
  },
  {
    "id": 52,
    "chapter": 1,
    "source_number": 52,
    "question": "Mục tiêu chính của Học máy không giám sát là gì?",
    "options": {
      "A": "Phân loại dữ liệu dựa theo nhãn.",
      "B": "Phát hiện xu hướng và mẫu trong dữ liệu.",
      "C": "Nhận diện khuôn mặt.",
      "D": "Điều khiển xe tự lái."
    },
    "answer": "B",
    "explanation": "Mục tiêu chính của học không giám sát là khám phá các mẫu ẩn (patterns), cấu trúc hoặc xu hướng tiềm tàng trong dữ liệu."
  },
  {
    "id": 53,
    "chapter": 1,
    "source_number": 53,
    "question": "Trong học giám sát, dữ liệu đầu vào và đầu ra được gọi là gì?",
    "options": {
      "A": "Dữ liệu tùy ý.",
      "B": "Dữ liệu phổ quát.",
      "C": "Dữ liệu chứng minh.",
      "D": "Dữ liệu được gán nhãn."
    },
    "answer": "D",
    "explanation": "Trong học có giám sát, mỗi mẫu dữ liệu đều đi kèm đầu vào và đầu ra tương ứng nên được gọi là dữ liệu được gán nhãn (labeled data)."
  },
  {
    "id": 54,
    "chapter": 1,
    "source_number": 54,
    "question": "Học bán giám sát thường áp dụng khi nào?",
    "options": {
      "A": "Có nhiều dữ liệu có nhãn.",
      "B": "Mô hình không cần học từ dữ liệu.",
      "C": "Không thể lấy bất kỳ nhãn nào.",
      "D": "Dữ liệu có nhãn hiếm hoặc tốn kém để thu thập."
    },
    "answer": "D",
    "explanation": "Học bán giám sát đặc biệt hữu ích khi dữ liệu có nhãn rất ít hoặc tốn nhiều chi phí, nhân lực để gán nhãn thủ công."
  },
  {
    "id": 55,
    "chapter": 5,
    "source_number": 1,
    "question": "Khi sử dụng ChatGPT để tạo ảnh, người dùng cần cung cấp … để đạt được kết quả tốt nhất.",
    "options": {
      "A": "Ảnh",
      "B": "Dữ liệu",
      "C": "Một mô tả chi tiết",
      "D": "Tất cả đều sai"
    },
    "answer": "C",
    "explanation": "Khi tạo ảnh bằng ChatGPT/AI, mô tả (prompt) càng chi tiết và rõ ràng thì hình ảnh đầu ra càng sát với ý tưởng của người dùng."
  },
  {
    "id": 56,
    "chapter": 5,
    "source_number": 2,
    "question": "Một trong những yếu tố quan trọng trong việc tạo ảnh là … của người dùng.",
    "options": {
      "A": "Dữ liệu",
      "B": "Đưa ảnh mẫu vào",
      "C": "Một mô tả chi tiết",
      "D": "Sự sáng tạo"
    },
    "answer": "D",
    "explanation": "Sự sáng tạo của người dùng giúp định hình ý tưởng, phong cách và chi tiết độc đáo khi thiết kế prompt tạo ảnh."
  },
  {
    "id": 57,
    "chapter": 5,
    "source_number": 3,
    "question": "Tại sao việc cung cấp mô tả chi tiết lại quan trọng khi tạo ảnh bằng ChatGPT?",
    "options": {
      "A": "Để giao tiếp hiệu quả hơn",
      "B": "Để tăng tốc độ tạo ảnh",
      "C": "Để hình ảnh tạo ra phù hợp với mong muốn",
      "D": "Không quan trọng"
    },
    "answer": "C",
    "explanation": "Mô tả chi tiết giúp AI hiểu rõ bố cục, chủ thể, ánh sáng và phong cách để tạo ra hình ảnh đúng như mong muốn."
  },
  {
    "id": 58,
    "chapter": 5,
    "source_number": 4,
    "question": "Cấu trúc mô tả hình ảnh bao gồm những thành phần nào?",
    "options": {
      "A": "Hành động hoặc trạng thái, phong cách thể hiện, bối cảnh, chi tiết bổ sung, chất lượng ảnh.",
      "B": "Chủ thể chính, hành động hoặc trạng thái, chi tiết bổ sung, chất lượng ảnh.",
      "C": "Chủ thể chính, hành động hoặc trạng thái, phong cách thể hiện, bối cảnh, chi tiết bổ sung, chất lượng ảnh.",
      "D": "Chủ thể chính, hành động hoặc trạng thái, phong cách thể hiện, đối tượng, chi tiết bổ sung, chất lượng ảnh."
    },
    "answer": "C",
    "explanation": "Cấu trúc chuẩn một prompt mô tả hình ảnh gồm 6 thành phần: Chủ thể chính, hành động/trạng thái, phong cách thể hiện, bối cảnh, chi tiết bổ sung và chất lượng ảnh."
  },
  {
    "id": 59,
    "chapter": 5,
    "source_number": 5,
    "question": "Câu lệnh nào đúng để yêu cầu ChatGPT tạo kịch bản video với một chủ đề cụ thể?",
    "options": {
      "A": "Xin hãy viết cho tôi một phim.",
      "B": "Hãy tạo cho tôi một câu chuyện hay với chủ đề: “…”",
      "C": "Tạo một video theo ý tôi.",
      "D": "Viết một kịch bản video bất kỳ."
    },
    "answer": "B",
    "explanation": "Câu lệnh 'Hãy tạo cho tôi một câu chuyện hay với chủ đề: “…”' nêu rõ yêu cầu và chủ đề cụ thể, giúp ChatGPT viết kịch bản đúng trọng tâm."
  },
  {
    "id": 60,
    "chapter": 5,
    "source_number": 6,
    "question": "Các thành phần nào cần xuất hiện trong mỗi đoạn nội dung của kịch bản video được tạo bởi ChatGPT?",
    "options": {
      "A": "Gợi ý hình ảnh và tiêu đề",
      "B": "Gợi ý lời thoại và gợi ý nội dung hình ảnh",
      "C": "Mô tả câu chuyện và nhân vật",
      "D": "Chỉ cần một lời thoại"
    },
    "answer": "B",
    "explanation": "Mỗi phân cảnh trong kịch bản video cần có gợi ý lời thoại (phần nghe) và gợi ý nội dung hình ảnh (phần nhìn) để dễ dàng sản xuất."
  },
  {
    "id": 61,
    "chapter": 5,
    "source_number": 7,
    "question": "Điền vào dấu … để được một kịch bản tạo video hoàn chỉnh: Hãy tạo cho tôi một câu chuyện hay với … mỗi đoạn nội dung cần kèm theo gợi ý lời thoại, gợi ý nội dung hình ảnh.",
    "options": {
      "A": "Tình huống",
      "B": "Chủ đề",
      "C": "Nội dung",
      "D": "Khán giả"
    },
    "answer": "B",
    "explanation": "Chủ đề là yếu tố cốt lõi cần điền vào câu lệnh để định hướng toàn bộ nội dung câu chuyện và kịch bản video."
  },
  {
    "id": 62,
    "chapter": 5,
    "source_number": 8,
    "question": "Trong sáng tạo nội dung, thị trường mục tiêu được định nghĩa là gì?",
    "options": {
      "A": "Tất cả mọi người",
      "B": "Nhóm người cụ thể có nhu cầu và sở thích chung",
      "C": "Những người yêu thích nghệ thuật",
      "D": "Khán giả số một"
    },
    "answer": "B",
    "explanation": "Thị trường mục tiêu (target audience) là nhóm đối tượng cụ thể có chung nhu cầu, hành vi hoặc sở thích mà nội dung hướng tới."
  },
  {
    "id": 63,
    "chapter": 5,
    "source_number": 9,
    "question": "Một trong những lợi ích của việc sử dụng nội dung đa dạng là gì?",
    "options": {
      "A": "Chỉ tốn nhiều thời gian",
      "B": "Giúp bảo đảm không ai quan tâm đến doanh nghiệp",
      "C": "Tăng cường khả năng tiếp cận và tạo sự thu hút",
      "D": "Tăng chi phí sản xuất nội dung"
    },
    "answer": "C",
    "explanation": "Nội dung đa dạng (văn bản, hình ảnh, video, âm thanh) giúp tiếp cận nhiều nhóm khán giả khác nhau và tăng sức hút."
  },
  {
    "id": 64,
    "chapter": 5,
    "source_number": 10,
    "question": "Để bắt đầu quá trình sáng tạo nội dung, điều gì là cần thiết nhất?",
    "options": {
      "A": "Công cụ thu âm",
      "B": "Nguồn cảm hứng",
      "C": "Kỹ năng viết",
      "D": "Phần mềm chỉnh sửa"
    },
    "answer": "B",
    "explanation": "Nguồn cảm hứng là điểm khởi đầu quan trọng nhất để hình thành ý tưởng trước khi tiến hành viết hay sản xuất nội dung."
  },
  {
    "id": 65,
    "chapter": 5,
    "source_number": 11,
    "question": "Để sáng tác nhạc bằng AI ta sử dụng phần mềm nào sau đây?",
    "options": {
      "A": "ChatGPT và Gamma",
      "B": "Gamma và Suno",
      "C": "ChatGPT và Suno",
      "D": "Không có đáp án đúng"
    },
    "answer": "C",
    "explanation": "Quy trình sáng tác nhạc bằng AI phổ biến là dùng ChatGPT để viết lời bài hát và dùng Suno AI để phổ nhạc, tạo giọng hát."
  },
  {
    "id": 66,
    "chapter": 5,
    "source_number": 12,
    "question": "Cấu trúc câu lệnh chi tiết để yêu cầu ChatGPT sáng tác nhạc",
    "options": {
      "A": "Yêu cầu, nhiệm vụ, chủ đề, đối tượng người nghe, cảm xúc muốn truyền tải, ngôn ngữ.",
      "B": "Nhiệm vụ, chủ đề, đối tượng người nghe, cảm xúc muốn truyền tải, ngôn ngữ, yêu cầu khác.",
      "C": "Đóng vai, chủ đề, đối tượng người nghe, cảm xúc muốn truyền tải, ngôn ngữ, yêu cầu khác.",
      "D": "Đóng vai, nhiệm vụ, chủ đề, đối tượng người nghe, cảm xúc muốn truyền tải, ngôn ngữ, yêu cầu khác."
    },
    "answer": "D",
    "explanation": "Cấu trúc prompt sáng tác nhạc đầy đủ gồm: Đóng vai, nhiệm vụ, chủ đề, đối tượng người nghe, cảm xúc muốn truyền tải, ngôn ngữ và yêu cầu khác."
  },
  {
    "id": 67,
    "chapter": 5,
    "source_number": 13,
    "question": "Nội dung hình ảnh trong kịch bản video nên có chức năng gì?",
    "options": {
      "A": "Chỉ để trang trí",
      "B": "Làm cho video dài hơn",
      "C": "Hỗ trợ trực quan cho nội dung câu chuyện",
      "D": "Làm cho người xem thấy nhàm chán"
    },
    "answer": "C",
    "explanation": "Hình ảnh trong kịch bản video đóng vai trò minh họa trực quan, giúp người xem dễ hình dung và cảm nhận câu chuyện."
  },
  {
    "id": 68,
    "chapter": 5,
    "source_number": 14,
    "question": "Lời thoại trong kịch bản video có vai trò gì?",
    "options": {
      "A": "Ghi lại âm thanh.",
      "B": "Diễn tả cảm xúc nhân vật.",
      "C": "Chỉ định thời gian.",
      "D": "Tạo nhạc nền."
    },
    "answer": "B",
    "explanation": "Lời thoại giúp truyền tải thông điệp, dẫn dắt mạch truyện và diễn tả cảm xúc, tính cách của nhân vật."
  },
  {
    "id": 69,
    "chapter": 5,
    "source_number": 15,
    "question": "Để sáng tác bài hát bằng ChatGPT, người dùng cần cung cấp thông tin nào sau đây?",
    "options": {
      "A": "Chỉ cần tên bài hát",
      "B": "Chủ đề, đối tượng người nghe, cảm xúc, ngôn ngữ và yêu cầu khác",
      "C": "Chỉ cần ngôn ngữ",
      "D": "Chủ đề và nhạc điệu"
    },
    "answer": "B",
    "explanation": "Cung cấp đủ chủ đề, đối tượng, cảm xúc, ngôn ngữ và yêu cầu riêng giúp ChatGPT sáng tác lời bài hát hay và sát ý hơn."
  },
  {
    "id": 70,
    "chapter": 5,
    "source_number": 16,
    "question": "Để tạo ra bài hát bằng Suno, bước đầu tiên cần thực hiện là gì?",
    "options": {
      "A": "Chọn một thể loại nhạc",
      "B": "Đăng nhập",
      "C": "Tải bản nhạc lên",
      "D": "Viết lời bài hát"
    },
    "answer": "B",
    "explanation": "Để sử dụng Suno AI tạo nhạc, bước đầu tiên người dùng cần đăng nhập vào tài khoản trên nền tảng Suno."
  },
  {
    "id": 71,
    "chapter": 5,
    "source_number": 17,
    "question": "Sau khi viết lời bài hát, ChatGPT sẽ gợi ý điều gì cho người dùng?",
    "options": {
      "A": "Các nghệ sĩ chuyên sáng tác",
      "B": "Tiêu đề phù hợp và style of music",
      "C": "Thời gian hoàn thành bài hát",
      "D": "Phiên bản gốc của bài hát"
    },
    "answer": "B",
    "explanation": "Sau khi viết lời, ChatGPT thường gợi ý thêm tiêu đề bài hát và phong cách âm nhạc (style of music) để người dùng nhập vào Suno."
  },
  {
    "id": 72,
    "chapter": 5,
    "source_number": 18,
    "question": "Suno là một phần mềm tạo nhạc miễn phí hay có phí?",
    "options": {
      "A": "Có phí hoàn toàn",
      "B": "Miễn phí có giới hạn",
      "C": "Miễn phí hoàn toàn",
      "D": "không có đáp án đúng"
    },
    "answer": "B",
    "explanation": "Suno cung cấp gói miễn phí có giới hạn số lượng credit/bài hát mỗi ngày và các gói trả phí cho nhu cầu cao hơn."
  },
  {
    "id": 73,
    "chapter": 5,
    "source_number": 19,
    "question": "Trong quá trình sáng tác nhạc, yếu tố nào quan trọng nhất để xác định bài hát?",
    "options": {
      "A": "Điệp khúc",
      "B": "Giai điệu",
      "C": "Chủ đề",
      "D": "Nhịp điệu"
    },
    "answer": "C",
    "explanation": "Chủ đề là yếu tố nền tảng giúp xác định thông điệp, ca từ và hướng phát triển của toàn bộ bài hát."
  },
  {
    "id": 74,
    "chapter": 5,
    "source_number": 20,
    "question": "Khi yêu cầu sáng tác một bài hát, thông tin quan trọng nào cần cung cấp?",
    "options": {
      "A": "Đối tượng người nghe",
      "B": "Thời gian sáng tác",
      "C": "Số lượng nốt nhạc",
      "D": "Nghệ sĩ thể hiện"
    },
    "answer": "A",
    "explanation": "Xác định đối tượng người nghe giúp chọn ngôn từ, giai điệu và phong cách âm nhạc phù hợp."
  },
  {
    "id": 75,
    "chapter": 5,
    "source_number": 21,
    "question": "Công cụ nào được sử dụng để tạo âm thanh nhạc trong quá trình sáng tác?",
    "options": {
      "A": "Gamma",
      "B": "Suno",
      "C": "Excel",
      "D": "PowerPoint"
    },
    "answer": "B",
    "explanation": "Suno là công cụ AI chuyên dụng để tạo âm thanh, giai điệu và giọng hát hoàn chỉnh từ văn bản."
  },
  {
    "id": 76,
    "chapter": 5,
    "source_number": 22,
    "question": "Để tạo bài thuyết trình bằng chatGPT và Gamma, thông tin nào không cần thiết phải cung cấp?",
    "options": {
      "A": "Chủ đề thuyết trình",
      "B": "Đối tượng người nghe",
      "C": "Số lượng slide mong muốn",
      "D": "Hình ảnh sẽ sử dụng trong bài thuyết trình"
    },
    "answer": "D",
    "explanation": "Gamma có khả năng tự động tìm hoặc tạo hình ảnh minh họa phù hợp cho slide nên không bắt buộc phải cung cấp sẵn hình ảnh."
  },
  {
    "id": 77,
    "chapter": 5,
    "source_number": 23,
    "question": "Gamma được sử dụng để làm gì trong quá trình tạo bài thuyết trình?",
    "options": {
      "A": "Viết nội dung thuyết trình",
      "B": "Thiết kế slide thuyết trình",
      "C": "Chỉnh sửa âm thanh bài thuyết trình",
      "D": "Tạo video giới thiệu"
    },
    "answer": "B",
    "explanation": "Gamma là công cụ AI chuyên hỗ trợ thiết kế, dàn trang và trình bày slide thuyết trình tự động."
  },
  {
    "id": 78,
    "chapter": 5,
    "source_number": 24,
    "question": "Sau khi đăng nhập để tạo slide tự động trong Gamma, bạn cần làm gì đầu tiên?",
    "options": {
      "A": "Nhập mã code",
      "B": "Nhấn vào 'Tạo mới' và dán văn bản",
      "C": "Lập trình nội dung slide",
      "D": "Ghi âm bài thuyết trình"
    },
    "answer": "B",
    "explanation": "Trong Gamma, sau khi đăng nhập, bạn chọn 'Tạo mới' (Create new) và dán nội dung văn bản đã chuẩn bị từ ChatGPT để AI dựng slide."
  },
  {
    "id": 79,
    "chapter": 5,
    "source_number": 25,
    "question": "Tại sao việc sử dụng hình ảnh trong slide là cần thiết?",
    "options": {
      "A": "Để làm đẹp slide",
      "B": "Để thu hút sự chú ý và minh họa cho nội dung",
      "C": "Để giảm số lượng chữ",
      "D": "Để tránh nói lắm"
    },
    "answer": "B",
    "explanation": "Hình ảnh giúp slide sinh động, thu hút sự chú ý của người nghe và minh họa trực quan cho ý chính."
  },
  {
    "id": 80,
    "chapter": 5,
    "source_number": 26,
    "question": "Bước đầu tiên trong việc tạo bài thuyết trình là gì?",
    "options": {
      "A": "Chọn màu nền cho slide",
      "B": "Xác định chủ đề thuyết trình",
      "C": "Tạo biểu đồ",
      "D": "Tìm kiếm hình ảnh"
    },
    "answer": "B",
    "explanation": "Xác định rõ chủ đề thuyết trình luôn là bước đầu tiên để xây dựng dàn ý và nội dung phù hợp."
  },
  {
    "id": 81,
    "chapter": 5,
    "source_number": 27,
    "question": "Để Tạo bài thuyết trình bằng AI ta sử dụng phần mềm nào sau đây?",
    "options": {
      "A": "ChatGPT và Suno",
      "B": "Gamma và Suno",
      "C": "ChatGPT và Gamma",
      "D": "Không có đáp án đúng"
    },
    "answer": "C",
    "explanation": "Sự kết hợp phổ biến để làm slide bằng AI là dùng ChatGPT soạn dàn ý/nội dung và dùng Gamma để thiết kế slide."
  },
  {
    "id": 82,
    "chapter": 5,
    "source_number": 28,
    "question": "Một trong những cách ứng dụng AI để tăng đơn hàng là gì?",
    "options": {
      "A": "Trả lời tất cả tin nhắn qua điện thoại",
      "B": "Dùng chatbot AI để cá nhân hóa trải nghiệm khách hàng",
      "C": "Chỉ gửi email quảng cáo",
      "D": "Thuyết phục khách hàng trực tiếp"
    },
    "answer": "B",
    "explanation": "Chatbot AI hỗ trợ tư vấn 24/7 và cá nhân hóa gợi ý sản phẩm theo nhu cầu từng khách hàng, từ đó tăng tỷ lệ chốt đơn."
  },
  {
    "id": 83,
    "chapter": 5,
    "source_number": 29,
    "question": "Một slogan tốt cần được viết như thế nào?",
    "options": {
      "A": "Dài hơn 10 từ",
      "B": "Ngắn gọn, súc tích và dễ nhớ",
      "C": "Sử dụng nhiều từ ngữ chuyên ngành",
      "D": "Không liên quan đến sản phẩm"
    },
    "answer": "B",
    "explanation": "Slogan hiệu quả cần ngắn gọn, súc tích, dễ nhớ và truyền tải nhanh giá trị cốt lõi của thương hiệu."
  },
  {
    "id": 84,
    "chapter": 5,
    "source_number": 30,
    "question": "Nội dung nào sau đây không phải là định nghĩa của sáng tạo nội dung?",
    "options": {
      "A": "Tạo ra nội dung mới",
      "B": "Chỉ sao chép nội dung từ nguồn khác",
      "C": "Phát triển ý tưởng để thu hút người đọc",
      "D": "Sử dụng ngôn ngữ phù hợp để giao tiếp"
    },
    "answer": "B",
    "explanation": "Sáng tạo nội dung đòi hỏi sự mới mẻ và giá trị; việc chỉ sao chép nguyên văn từ nguồn khác không phải là sáng tạo nội dung."
  },
  {
    "id": 85,
    "chapter": 5,
    "source_number": 31,
    "question": "Mục tiêu chính của sáng tạo nội dung là gì?",
    "options": {
      "A": "Tăng lượng người theo dõi",
      "B": "Cung cấp giá trị cho người đọc",
      "C": "Tăng doanh thu từ quảng cáo",
      "D": "Xây dựng thương hiệu cá nhân"
    },
    "answer": "B",
    "explanation": "Mục tiêu cốt lõi của sáng tạo nội dung là mang lại giá trị hữu ích (kiến thức, giải trí, giải pháp) cho người đọc/người xem."
  },
  {
    "id": 86,
    "chapter": 5,
    "source_number": 32,
    "question": "Kênh nào sau đây thường được sử dụng để sáng tạo nội dung?",
    "options": {
      "A": "Tiktok",
      "B": "Youtube",
      "C": "Instagram",
      "D": "Tất cả các kênh trên"
    },
    "answer": "D",
    "explanation": "TikTok, YouTube và Instagram đều là các nền tảng phổ biến hàng đầu để xuất bản và sáng tạo nội dung số."
  },
  {
    "id": 87,
    "chapter": 5,
    "source_number": 33,
    "question": "Prompt là gì?",
    "options": {
      "A": "Một dạng hợp đồng",
      "B": "Một câu lệnh hoặc hướng dẫn đầu vào cho hệ thống AI",
      "C": "Một loại hình nghệ thuật",
      "D": "Một ứng dụng di động"
    },
    "answer": "B",
    "explanation": "Prompt là câu lệnh, đoạn văn bản hoặc hướng dẫn đầu vào mà người dùng cung cấp để yêu cầu hệ thống AI thực hiện tác vụ."
  },
  {
    "id": 88,
    "chapter": 5,
    "source_number": 34,
    "question": "Yếu tố nào không phải là thành phần của đầu vào trong một prompt?",
    "options": {
      "A": "Gán vai trò",
      "B": "Nhiệm vụ",
      "C": "Phản hồi",
      "D": "Bối cảnh"
    },
    "answer": "C",
    "explanation": "Gán vai trò, nhiệm vụ và bối cảnh là các thành phần đầu vào của prompt; còn 'Phản hồi' là kết quả đầu ra của AI."
  },
  {
    "id": 89,
    "chapter": 5,
    "source_number": 35,
    "question": "Để viết một prompt chất lượng, bạn cần ít nhất yếu tố nào?",
    "options": {
      "A": "Gán vai trò",
      "B": "Nhiệm vụ",
      "C": "Bối cảnh",
      "D": "Tiêu chuẩn đầu ra"
    },
    "answer": "B",
    "explanation": "Nhiệm vụ (Task) là yếu tố tối thiểu và bắt buộc phải có để AI biết chính xác bạn muốn nó làm gì."
  },
  {
    "id": 90,
    "chapter": 5,
    "source_number": 36,
    "question": "Bối cảnh trong prompt giúp ChatGPT làm gì?",
    "options": {
      "A": "Tăng tốc độ xử lý",
      "B": "Hiểu rõ hơn về tình huống và người dùng",
      "C": "Tự động cải thiện chất lượng phản hồi",
      "D": "Giảm chi phí vận hành"
    },
    "answer": "B",
    "explanation": "Bối cảnh (Context) cung cấp thông tin nền giúp ChatGPT hiểu rõ tình huống, mục tiêu và đối tượng để trả lời sát thực tế."
  },
  {
    "id": 91,
    "chapter": 5,
    "source_number": 37,
    "question": "Yếu tố nào thuộc về đầu ra trong một prompt?",
    "options": {
      "A": "Kết quả",
      "B": "Nhiệm vụ",
      "C": "Gán vai trò",
      "D": "Dữ liệu cần xử lý"
    },
    "answer": "A",
    "explanation": "Kết quả (định dạng, độ dài, văn phong đầu ra) là yếu tố thuộc phần tiêu chuẩn đầu ra của một prompt."
  },
  {
    "id": 92,
    "chapter": 5,
    "source_number": 38,
    "question": "Khi viết prompt, điều nào sau đây nên được hạn chế?",
    "options": {
      "A": "Sử dụng ngôn ngữ thông dụng",
      "B": "Độ dài quá ngắn",
      "C": "Độ dài quá dài (trên 300 từ).",
      "D": "Đưa ra nhiều ví dụ mẫu"
    },
    "answer": "C",
    "explanation": "Prompt quá dài dòng, lan man (trên 300 từ không có cấu trúc) dễ làm AI mất tập trung vào yêu cầu chính."
  },
  {
    "id": 93,
    "chapter": 5,
    "source_number": 39,
    "question": "Phong cách trả lời trong tiêu chuẩn đầu ra có thể nào?",
    "options": {
      "A": "Hài hước",
      "B": "Chuyên nghiệp",
      "C": "Thân thiện",
      "D": "Tất cả các đáp án trên"
    },
    "answer": "D",
    "explanation": "Tùy vào mục đích sử dụng, bạn có thể yêu cầu AI trả lời theo nhiều phong cách: hài hước, chuyên nghiệp hoặc thân thiện."
  },
  {
    "id": 94,
    "chapter": 5,
    "source_number": 40,
    "question": "Mục đích chính của việc gán vai trò trong prompt là gì?",
    "options": {
      "A": "Tăng tốc độ xử lý của AI",
      "B": "Ngăn AI đưa ra câu trả lời sai",
      "C": "Giúp AI hiểu rõ việc cần làm và ngữ cảnh hơn",
      "D": "Giảm thiểu dữ liệu đầu vào"
    },
    "answer": "C",
    "explanation": "Gán vai trò (ví dụ: chuyên gia marketing, giảng viên...) giúp AI định hình góc nhìn chuyên môn và văn phong phù hợp ngữ cảnh."
  },
  {
    "id": 95,
    "chapter": 5,
    "source_number": 41,
    "question": "Yếu tố nào liên quan đến việc giới hạn độ tuổi hay trình độ của người đọc trong một prompt?",
    "options": {
      "A": "Tiêu chuẩn đầu ra",
      "B": "Lối diễn đạt",
      "C": "Giới hạn",
      "D": "Dữ liệu cần xử lý"
    },
    "answer": "C",
    "explanation": "Yếu tố 'Giới hạn' (Constraints) dùng để khoanh vùng đối tượng người đọc (độ tuổi, trình độ) hoặc phạm vi nội dung."
  },
  {
    "id": 96,
    "chapter": 5,
    "source_number": 42,
    "question": "Việc sử dụng ví dụ mẫu trong một prompt giúp ChatGPT như thế nào?",
    "options": {
      "A": "Đưa ra nhiều câu trả lời hơn",
      "B": "Học từ một ví dụ để thực hiện nhiệm vụ",
      "C": "Giảm thiểu thời gian phản hồi",
      "D": "Tăng cường khả năng xử lý ngôn ngữ"
    },
    "answer": "B",
    "explanation": "Kỹ thuật cung cấp ví dụ mẫu (Few-shot prompting) giúp ChatGPT học theo khuôn mẫu để tạo ra kết quả đúng cấu trúc mong muốn."
  },
  {
    "id": 97,
    "chapter": 5,
    "source_number": 43,
    "question": "Phần nào thường xuất hiện đầu tiên trong một bản báo cáo?",
    "options": {
      "A": "Kết quả đạt được",
      "B": "Khó khăn và giải pháp",
      "C": "Mục tiêu báo cáo",
      "D": "Kiến nghị cuối kỳ"
    },
    "answer": "C",
    "explanation": "Mục tiêu báo cáo thường đặt ở phần mở đầu để người đọc nắm ngay mục đích và phạm vi của bản báo cáo."
  },
  {
    "id": 98,
    "chapter": 5,
    "source_number": 44,
    "question": "Cấu trúc cơ bản của một kế hoạch gồm những nội dung nào?",
    "options": {
      "A": "Bối cảnh - Mục tiêu - Hoạt động - Nhân sự - Kết quả kỳ vọng",
      "B": "Mục tiêu - Hình ảnh - Kịch bản - Nhân sự",
      "C": "Giới thiệu - Tài liệu tham khảo - Phụ lục",
      "D": "Địa điểm - Khách mời - Kế toán"
    },
    "answer": "A",
    "explanation": "Một bản kế hoạch bài bản cần có đầy đủ các phần: Bối cảnh, Mục tiêu, Hoạt động triển khai, Nhân sự phụ trách và Kết quả kỳ vọng."
  },
  {
    "id": 99,
    "chapter": 5,
    "source_number": 45,
    "question": "Cấu trúc câu lệnh chi tiết để yêu cầu ChatGPT tạo nội dung bài thuyết trình",
    "options": {
      "A": "Yêu cầu, chủ đề, đối tượng, số lượng slide, nội dung chính, mục tiêu, cách trình bày.",
      "B": "Nhiệm vụ, chủ đề, đối tượng, số lượng slide, nội dung chính, mục tiêu, cách trình bày.",
      "C": "Đóng vai, chủ đề, đối tượng, số lượng slide, nội dung chính, mục tiêu, cách trình bày.",
      "D": "Đóng vai, nhiệm vụ, chủ đề, đối tượng, số lượng slide, nội dung chính, mục tiêu, cách trình bày."
    },
    "answer": "D",
    "explanation": "Cấu trúc prompt tạo nội dung thuyết trình đầy đủ gồm: Đóng vai, nhiệm vụ, chủ đề, đối tượng, số lượng slide, nội dung chính, mục tiêu và cách trình bày."
  },
  {
    "id": 100,
    "chapter": 5,
    "source_number": 46,
    "question": "Cấu trúc câu lệnh chi tiết để yêu cầu ChatGPT Sáng tạo tên thương hiệu, slogan.",
    "options": {
      "A": "Đóng vai, yêu cầu",
      "B": "Đóng vai, đối tượng",
      "C": "Đóng vai, nhiệm vụ, yêu cầu",
      "D": "Nhiệm vụ, yêu cầu"
    },
    "answer": "C",
    "explanation": "Prompt sáng tạo tên thương hiệu và slogan hiệu quả gồm 3 thành phần chính: Đóng vai, nhiệm vụ và yêu cầu cụ thể."
  },
  {
    "id": 101,
    "chapter": 5,
    "source_number": 47,
    "question": "Câu lệnh nào dùng để yêu cầu ChatGPT tạo một bài thuyết trình?",
    "options": {
      "A": "Hãy viết cho tôi một bài thuyết trình",
      "B": "Bạn hãy đóng vai là một chuyên gia sáng tạo bài slide thuyết trình chuyên nghiệp",
      "C": "Tạo một slide thuyết trình với nội dung không rõ ràng",
      "D": "Chỉ cần tạo một bài thuyết trình"
    },
    "answer": "B",
    "explanation": "Câu lệnh gán vai trò 'chuyên gia sáng tạo bài slide thuyết trình chuyên nghiệp' giúp AI tạo bố cục logic và chuyên nghiệp hơn."
  },
  {
    "id": 102,
    "chapter": 5,
    "source_number": 48,
    "question": "Một trong những nguyên tắc cần nhớ khi sử dụng AI trong công việc văn phòng là gì?",
    "options": {
      "A": "AI có thể thay thế hoàn toàn tư duy cá nhân",
      "B": "Luôn giữ bí mật thông tin nội bộ khi nhập vào AI",
      "C": "Không cần quan tâm đến bảo mật dữ liệu",
      "D": "Càng đặt câu hỏi chung chung, AI càng dễ hiểu"
    },
    "answer": "B",
    "explanation": "Nguyên tắc an toàn thông tin hàng đầu khi dùng AI văn phòng là không nhập dữ liệu mật, thông tin nội bộ nhạy cảm lên các công cụ AI công cộng."
  },
  {
    "id": 103,
    "chapter": 5,
    "source_number": 49,
    "question": "Vì sao cần kiểm tra lại văn bản do ChatGPT tạo ra?",
    "options": {
      "A": "Để thêm phần hoa mỹ",
      "B": "Vì ChatGPT có thể sai thông tin hoặc chưa phù hợp ngữ cảnh",
      "C": "Vì văn bản AI luôn quá ngắn",
      "D": "Vì pháp luật cấm dùng AI"
    },
    "answer": "B",
    "explanation": "ChatGPT có thể gặp hiện tượng 'ảo giác' (tạo thông tin sai lệch) hoặc diễn đạt chưa sát bối cảnh thực tế, nên luôn cần con người kiểm duyệt lại."
  },
  {
    "id": 104,
    "chapter": 5,
    "source_number": 50,
    "question": "Mục tiêu chính của việc tóm tắt văn bản bằng ChatGPT là gì?",
    "options": {
      "A": "Viết lại văn bản dài hơn",
      "B": "Xóa bớt các ý không liên quan",
      "C": "Rút gọn nội dung nhưng vẫn giữ ý chính",
      "D": "Thay đổi hoàn toàn nội dung gốc"
    },
    "answer": "C",
    "explanation": "Tóm tắt văn bản nhằm rút gọn độ dài tài liệu nhưng vẫn bảo toàn đầy đủ các ý chính quan trọng nhất."
  },
  {
    "id": 105,
    "chapter": 5,
    "source_number": 51,
    "question": "Lưu ý khi sử dụng ChatGPT để tóm tắt tài liệu hành chính là gì?",
    "options": {
      "A": "Giữ nguyên cấu trúc và ngôn ngữ trang trọng",
      "B": "Viết lại bằng ngôn ngữ đời thường",
      "C": "Tự ý thêm nội dung mới",
      "D": "Lược bỏ phần quyết định trong biên bản"
    },
    "answer": "A",
    "explanation": "Văn bản hành chính có tính quy phạm cao, vì vậy khi tóm tắt vẫn cần giữ cấu trúc rõ ràng và ngôn ngữ trang trọng."
  },
  {
    "id": 106,
    "chapter": 5,
    "source_number": 52,
    "question": "Sau khi nhận được bản tóm tắt từ ChatGPT, bạn cần làm gì?",
    "options": {
      "A": "In ra và nộp luôn",
      "B": "Đọc lại, chỉnh sửa theo ngữ cảnh thực tế",
      "C": "Gửi lại cho ChatGPT để xin xác nhận",
      "D": "Dùng bản gốc thay vì bản tóm tắt"
    },
    "answer": "B",
    "explanation": "Sau khi AI tóm tắt, người dùng cần đọc soát và hiệu chỉnh lại để đảm bảo chính xác và phù hợp với ngữ cảnh công việc."
  },
  {
    "id": 107,
    "chapter": 5,
    "source_number": 53,
    "question": "Ưu điểm của việc dùng AI để lập kế hoạch là gì?",
    "options": {
      "A": "Không cần kiểm tra lại",
      "B": "Có thể dùng thay thế hoàn toàn người viết",
      "C": "Có gợi ý nhanh, dễ chỉnh sửa theo thực tế",
      "D": "Đảm bảo tuyệt đối không sai sót"
    },
    "answer": "C",
    "explanation": "AI giúp lên khung kế hoạch rất nhanh với nhiều gợi ý hữu ích, từ đó người dùng dễ dàng tùy biến theo tình hình thực tế."
  },
  {
    "id": 108,
    "chapter": 5,
    "source_number": 54,
    "question": "Khi muốn tóm tắt nội dung từ video họp (.mp4, .mov...), bước đầu tiên bạn nên làm gì?",
    "options": {
      "A": "Chuyển video thành slide trình bày",
      "B": "Gửi video trực tiếp cho ChatGPT",
      "C": "Tách nhạc nền ra khỏi video",
      "D": "Dùng AIStudio hoặc công cụ tương tự để chuyển video thành văn bản"
    },
    "answer": "D",
    "explanation": "Để tóm tắt video họp, trước tiên cần chuyển đổi âm thanh/video thành văn bản (transcript) bằng công cụ như AI Studio."
  },
  {
    "id": 109,
    "chapter": 5,
    "source_number": 55,
    "question": "Sau khi chuyển video họp thành văn bản bằng AIStudio, bước tiếp theo là gì?",
    "options": {
      "A": "Chuyển sang PDF và lưu trữ",
      "B": "Dán nội dung vào ChatGPT để yêu cầu tóm tắt theo các mục cụ thể",
      "C": "Gửi file lên TikTok để chia sẻ",
      "D": "Sửa chính tả toàn bộ văn bản thủ công"
    },
    "answer": "B",
    "explanation": "Sau khi có bản ghi văn bản (transcript), bạn dán vào ChatGPT và yêu cầu tóm tắt theo các đầu mục mong muốn (nội dung, kết luận, việc cần làm)."
  },
  {
    "id": 110,
    "chapter": 5,
    "source_number": 56,
    "question": "AI có thể giúp sinh viên tóm tắt sách giáo khoa bằng cách nào?",
    "options": {
      "A": "Phân tích số trang in",
      "B": "Tự động chọn chương có hình minh họa",
      "C": "Xác định các ý chính, từ khóa và nội dung quan trọng",
      "D": "Cắt bỏ toàn bộ phần ví dụ minh họa"
    },
    "answer": "C",
    "explanation": "AI có khả năng phân tích văn bản dài để trích xuất nhanh các ý chính, từ khóa và khái niệm trọng tâm trong sách giáo khoa."
  },
  {
    "id": 111,
    "chapter": 5,
    "source_number": 57,
    "question": "Một nguy cơ tiềm ẩn khi sử dụng AI để tóm tắt tài liệu là gì?",
    "options": {
      "A": "Văn bản trở nên quá dài",
      "B": "Không thể in ra được",
      "C": "Máy tính bị nhiễm virus",
      "D": "Bỏ sót những chi tiết quan trọng nếu không kiểm duyệt"
    },
    "answer": "D",
    "explanation": "Nếu không kiểm tra lại, bản tóm tắt của AI có thể vô tình lược bỏ các chi tiết, số liệu hoặc điều kiện quan trọng."
  },
  {
    "id": 112,
    "chapter": 5,
    "source_number": 58,
    "question": "Câu nào sai khi nói về việc ứng dụng AI trong tóm tắt văn bản?",
    "options": {
      "A": "AI giúp học sinh hiểu sâu nội dung hơn mà không cần đọc bản gốc",
      "B": "AI có thể tóm tắt văn bản dài thành bản ngắn gọn, dễ hiểu",
      "C": "AI cần được huấn luyện bằng dữ liệu để thực hiện tóm tắt tốt",
      "D": "Kết quả tóm tắt cần được người dùng kiểm tra lại để đảm bảo chính xác"
    },
    "answer": "A",
    "explanation": "Tóm tắt chỉ giúp nắm ý chính nhanh; việc cho rằng AI giúp hiểu sâu hoàn toàn mà không cần đọc bản gốc là nhận định sai."
  },
  {
    "id": 113,
    "chapter": 5,
    "source_number": 59,
    "question": "AI có thể hỗ trợ người học tìm hiểu sự kiện lịch sử bằng cách nào?",
    "options": {
      "A": "Viết lại toàn bộ sách giáo khoa",
      "B": "Tạo ra lịch sử mới",
      "C": "Xoá bỏ các sự kiện không cần thiết",
      "D": "Trình bày sự kiện dưới dạng sơ đồ, timeline hoặc tóm tắt ngắn"
    },
    "answer": "D",
    "explanation": "AI có thể hệ thống hóa kiến thức lịch sử thành dòng thời gian (timeline), sơ đồ hoặc bản tóm tắt ngắn giúp người học dễ nhớ."
  },
  {
    "id": 114,
    "chapter": 5,
    "source_number": 60,
    "question": "Hạn chế của AI khi trả lời câu hỏi về sự kiện là gì?",
    "options": {
      "A": "Luôn cập nhật quá nhanh",
      "B": "Có thể thiếu dữ liệu mới nếu không truy cập internet hoặc nguồn tin cập nhật",
      "C": "Trả lời bằng hình ảnh thay vì văn bản",
      "D": "Không thể hỗ trợ các sự kiện lịch sử"
    },
    "answer": "B",
    "explanation": "Các mô hình AI bị giới hạn bởi mốc dữ liệu huấn luyện nên có thể thiếu thông tin mới nếu không được kết nối internet."
  },
  {
    "id": 115,
    "chapter": 5,
    "source_number": 61,
    "question": "Khi hỏi AI về một sự kiện xảy ra gần đây (ví dụ: tháng trước), người dùng nên làm gì?",
    "options": {
      "A": "Tắt Wi-Fi để AI xử lý nhanh hơn",
      "B": "Chọn chế độ chơi game",
      "C": "Sử dụng AI có khả năng truy cập web thời gian thực hoặc kiểm tra nguồn thông tin",
      "D": "Gửi yêu cầu in kết quả"
    },
    "answer": "C",
    "explanation": "Với các sự kiện mới diễn ra gần đây, cần dùng AI có tính năng tìm kiếm web thời gian thực và đối chiếu lại nguồn tin chính thống."
  },
  {
    "id": 116,
    "chapter": 5,
    "source_number": 62,
    "question": "Một rủi ro tiềm ẩn khi phụ thuộc hoàn toàn vào AI trong học ngoại ngữ là gì?",
    "options": {
      "A": "Không cần học nữa",
      "B": "Máy tính hư ngôn ngữ",
      "C": "AI làm thay cả phần thi cuối kỳ",
      "D": "Dễ bị nói sai ngữ cảnh nếu không hiểu cách sử dụng từ"
    },
    "answer": "D",
    "explanation": "Phụ thuộc hoàn toàn vào AI mà không hiểu bản chất ngữ pháp, sắc thái từ vựng dễ khiến người học dùng từ sai ngữ cảnh giao tiếp."
  },
  {
    "id": 117,
    "chapter": 5,
    "source_number": 63,
    "question": "Để dùng AI hiệu quả trong học ngoại ngữ, người học nên làm gì?",
    "options": {
      "A": "Chỉ dùng để dịch toàn bộ văn bản mà không cần hiểu",
      "B": "Không cần ghi chép gì",
      "C": "Học 1 ngôn ngữ và hỏi AI về ngôn ngữ khác",
      "D": "Dùng AI để luyện tập và kết hợp với phản hồi của giáo viên"
    },
    "answer": "D",
    "explanation": "Cách học ngoại ngữ hiệu quả nhất là dùng AI làm công cụ luyện tập thường xuyên kết hợp với sự hướng dẫn, chỉnh sửa của giáo viên."
  },
  {
    "id": 118,
    "chapter": 5,
    "source_number": 64,
    "question": "Khi sử dụng AI để hiểu nghĩa một từ mới, người học nên làm gì?",
    "options": {
      "A": "Đưa từ vào câu cụ thể để AI giải thích theo ngữ cảnh",
      "B": "Chỉ hỏi 'Từ này nghĩa là gì?'",
      "C": "Hỏi AI bằng tiếng mẹ đẻ",
      "D": "Bắt AI đưa đáp án trắc nghiệm"
    },
    "answer": "A",
    "explanation": "Một từ ngoại ngữ có thể mang nhiều nghĩa khác nhau; đặt từ vào câu cụ thể giúp AI giải thích chính xác nghĩa theo ngữ cảnh."
  },
  {
    "id": 119,
    "chapter": 5,
    "source_number": 65,
    "question": "Một hạn chế khi dùng AI để học từ vựng là gì?",
    "options": {
      "A": "AI luôn đúng tuyệt đối",
      "B": "AI dùng ngôn ngữ địa phương",
      "C": "AI có thể đưa ra nghĩa không phù hợp nếu ngữ cảnh mơ hồ hoặc không rõ ràng",
      "D": "AI chỉ dịch từng chữ cái"
    },
    "answer": "C",
    "explanation": "Nếu người học hỏi nghĩa từ một cách mơ hồ không có ngữ cảnh, AI có thể đưa ra nghĩa phổ biến nhưng không đúng với văn cảnh đang đọc."
  },
  {
    "id": 120,
    "chapter": 5,
    "source_number": 66,
    "question": "Khi học từ mới với AI, điều nào sau đây là không nên làm?",
    "options": {
      "A": "Xin ví dụ câu dùng từ đó trong văn cảnh cụ thể",
      "B": "Ghi lại từ mới và luyện phát âm",
      "C": "Hỏi nghĩa và cách dùng của từ theo từng ngữ cảnh",
      "D": "Học từ bằng cách chỉ tra nghĩa tiếng mẹ đẻ rồi bỏ qua"
    },
    "answer": "D",
    "explanation": "Chỉ tra nghĩa tiếng mẹ đẻ rồi bỏ qua mà không xem ví dụ hay cách dùng sẽ khiến bạn nhanh quên và không biết áp dụng từ vào câu."
  },
  {
    "id": 121,
    "chapter": 5,
    "source_number": 67,
    "question": "Điều gì quan trọng nhất khi yêu cầu AI giải thích một khái niệm khó?",
    "options": {
      "A": "Gõ câu hỏi càng dài càng tốt",
      "B": "Yêu cầu AI nói bằng tiếng nước ngoài",
      "C": "Cung cấp bối cảnh cụ thể và yêu cầu giải thích đơn giản, dễ hiểu",
      "D": "Bắt AI làm bài kiểm tra"
    },
    "answer": "C",
    "explanation": "Cung cấp bối cảnh (trình độ hiện tại) và yêu cầu giải thích đơn giản, kèm ví dụ thực tế giúp AI diễn đạt khái niệm khó trở nên dễ hiểu."
  },
  {
    "id": 122,
    "chapter": 5,
    "source_number": 68,
    "question": "Một lợi ích nổi bật của việc dùng AI để giải thích khái niệm khó là gì?",
    "options": {
      "A": "Giúp người học tiếp cận kiến thức theo nhiều cách trực quan, sinh động",
      "B": "Tránh việc học nhóm",
      "C": "Làm người học khỏi cần đọc sách",
      "D": "Gây ảo tưởng là đã hiểu sâu"
    },
    "answer": "A",
    "explanation": "AI có thể giải thích cùng một khái niệm theo nhiều cách tiếp cận trực quan, sinh động (ví dụ ẩn dụ, từng bước, bảng so sánh)."
  },
  {
    "id": 123,
    "chapter": 5,
    "source_number": 69,
    "question": "Khi code của bạn không chạy như mong đợi, điều nên làm là gì?",
    "options": {
      "A": "Hỏi ChatGPT đoạn code có thể sai",
      "B": "Xóa toàn bộ và viết lại",
      "C": "Tắt IDE đi",
      "D": "Cài lại Windows"
    },
    "answer": "A",
    "explanation": "Khi code chạy sai, bạn có thể gửi đoạn code kèm mô tả hành vi mong muốn để ChatGPT hỗ trợ phân tích và tìm nguyên nhân lỗi."
  },
  {
    "id": 124,
    "chapter": 5,
    "source_number": 70,
    "question": "ChatGPT có thể giúp bạn tạo công cụ tự động hóa trong trường hợp nào?",
    "options": {
      "A": "Làm báo cáo Excel từ file CSV",
      "B": "Dọn rác hệ thống",
      "C": "Mở khóa thiết bị",
      "D": "Xử lý phần cứng máy tính"
    },
    "answer": "A",
    "explanation": "ChatGPT rất giỏi viết các đoạn mã Python/VBA để tự động hóa xử lý dữ liệu văn phòng như xuất báo cáo Excel từ file CSV."
  },
  {
    "id": 125,
    "chapter": 5,
    "source_number": 71,
    "question": "Để viết phần mềm tính điểm trung bình sinh viên, bạn nên yêu cầu gì?",
    "options": {
      "A": "Viết phần mềm tính điểm trung bình với đầu vào là tên, điểm từng môn",
      "B": "Cho mình điểm luôn đi",
      "C": "Viết phần mềm học online",
      "D": "Cần phần mềm dùng AI"
    },
    "answer": "A",
    "explanation": "Mô tả rõ chức năng và dữ liệu đầu vào (tên, điểm từng môn) giúp ChatGPT viết đúng chương trình tính điểm trung bình bạn cần."
  },
  {
    "id": 126,
    "chapter": 5,
    "source_number": 72,
    "question": "ChatGPT hỗ trợ bạn chuyển đổi code giữa các ngôn ngữ như thế nào?",
    "options": {
      "A": "Bằng cách dịch thuật ngữ",
      "B": "Bằng cách tự viết lại đoạn code tương đương (Python → Java)",
      "C": "Bằng phần mềm dịch",
      "D": "Không thể chuyển đổi"
    },
    "answer": "B",
    "explanation": "ChatGPT hiểu cú pháp và logic của nhiều ngôn ngữ lập trình nên có thể dịch/viết lại đoạn mã tương đương từ Python sang Java hoặc ngược lại."
  },
  {
    "id": 127,
    "chapter": 5,
    "source_number": 73,
    "question": "Khi yêu cầu ChatGPT sửa lỗi, bạn nên tránh điều gì?",
    "options": {
      "A": "Cung cấp mã code rõ ràng",
      "B": "Cung cấp thông báo lỗi chi tiết",
      "C": "Gửi ảnh chụp màn hình thay vì văn bản",
      "D": "Giữ nguyên ngữ cảnh code ban đầu"
    },
    "answer": "C",
    "explanation": "Nên dán trực tiếp mã nguồn và thông báo lỗi dạng văn bản thay vì chỉ gửi ảnh chụp màn hình để AI đọc chính xác từng ký tự."
  },
  {
    "id": 128,
    "chapter": 5,
    "source_number": 74,
    "question": "ChatGPT có thể giúp bạn tạo phần mềm với giới hạn nào sau đây?",
    "options": {
      "A": "Phần mềm quy mô nhỏ, vừa, cần mô tả rõ ràng",
      "B": "Phần mềm có GUI phức tạp không cần mô tả",
      "C": "Phần mềm bảo mật cấp chính phủ",
      "D": "Phần mềm điều khiển robot công nghiệp"
    },
    "answer": "A",
    "explanation": "ChatGPT hỗ trợ tốt nhất cho các phần mềm, công cụ quy mô nhỏ và vừa khi người dùng mô tả yêu cầu rõ ràng."
  },
  {
    "id": 129,
    "chapter": 5,
    "source_number": 75,
    "question": "ChatGPT có thể hỗ trợ bạn điều gì khi viết mã lập trình?",
    "options": {
      "A": "Viết tài liệu kỹ thuật",
      "B": "Viết mã code mẫu theo yêu cầu",
      "C": "Kiểm tra phần cứng",
      "D": "Cài đặt hệ điều hành"
    },
    "answer": "B",
    "explanation": "Khi lập trình, ChatGPT hỗ trợ đắc lực trong việc sinh mã mẫu (boilerplate/code snippet) nhanh chóng theo yêu cầu."
  },
  {
    "id": 130,
    "chapter": 5,
    "source_number": 76,
    "question": "ChatGPT có thể giúp bạn làm gì khi thiết kế hệ thống phần mềm đơn giản?",
    "options": {
      "A": "Vẽ sơ đồ kiến trúc",
      "B": "Gợi ý chia module chức năng",
      "C": "Gợi ý công nghệ phù hợp",
      "D": "Tất cả các đáp án trên"
    },
    "answer": "D",
    "explanation": "Ở giai đoạn thiết kế hệ thống đơn giản, ChatGPT có thể gợi ý sơ đồ kiến trúc, cách chia module chức năng và công nghệ phù hợp."
  },
  {
    "id": 131,
    "chapter": 5,
    "source_number": 77,
    "question": "Đâu là cách đúng để yêu cầu ChatGPT giải thích thuật toán sắp xếp nhanh (QuickSort)?",
    "options": {
      "A": "Giải thích QuickSort bằng Python đơn giản cho người mới học",
      "B": "Giải thích giúp cái này",
      "C": "Code chạy không được",
      "D": "Không cần chi tiết"
    },
    "answer": "A",
    "explanation": "Yêu cầu nêu rõ thuật toán (QuickSort), ngôn ngữ (Python) và đối tượng (người mới học) giúp câu trả lời dễ hiểu và đúng trọng tâm."
  },
  {
    "id": 132,
    "chapter": 5,
    "source_number": 78,
    "question": "Đâu là một cách hiệu quả để yêu cầu ChatGPT giải thích đoạn mã lập trình?",
    "options": {
      "A": "Làm giùm mình cái này",
      "B": "Giải thích từng dòng code Python dưới đây giúp mình",
      "C": "Cho mình đáp án thôi",
      "D": "Cứ viết lại đoạn khác là được"
    },
    "answer": "B",
    "explanation": "Yêu cầu 'Giải thích từng dòng code Python dưới đây' giúp bạn hiểu rõ cơ chế hoạt động của chương trình thay vì chỉ chép đáp án."
  },
  {
    "id": 133,
    "chapter": 5,
    "source_number": 79,
    "question": "Khi chương trình bị lỗi và báo lỗi cụ thể, bạn nên làm gì để nhờ ChatGPT giúp?",
    "options": {
      "A": "Gỡ bỏ hết đoạn code",
      "B": "Tắt máy đi khởi động lại",
      "C": "Gửi ảnh màn hình cho ChatGPT",
      "D": "Sao chép và dán lỗi vào ChatGPT để hỏi nguyên nhân và cách sửa"
    },
    "answer": "D",
    "explanation": "Sao chép nguyên văn thông báo lỗi (error message/traceback) và dán vào ChatGPT là cách nhanh nhất để tìm nguyên nhân và hướng khắc phục."
  },
  {
    "id": 134,
    "chapter": 5,
    "source_number": 80,
    "question": "ChatGPT có thể giúp bạn gợi ý thuật toán tốt nhất khi nào?",
    "options": {
      "A": "Khi bạn mô tả rõ bài toán và yêu cầu đầu vào/đầu ra",
      "B": "Khi bạn đưa link YouTube",
      "C": "Khi bạn đưa file cài đặt",
      "D": "Khi bạn đưa mật khẩu hệ thống"
    },
    "answer": "A",
    "explanation": "AI chỉ có thể đề xuất thuật toán tối ưu khi hiểu rõ bài toán, dữ liệu đầu vào, đầu ra và các ràng buộc đi kèm."
  },
  {
    "id": 135,
    "chapter": 5,
    "source_number": 81,
    "question": "Với yêu cầu “Viết Python script tự động đổi tên file trong thư mục”, ChatGPT sẽ hỗ trợ gì?",
    "options": {
      "A": "Gợi ý phần mềm rename",
      "B": "Chặn quyền truy cập",
      "C": "Viết đoạn script tự động hóa",
      "D": "Yêu cầu nâng cấp RAM"
    },
    "answer": "C",
    "explanation": "Với yêu cầu đổi tên file hàng loạt, ChatGPT sẽ viết cho bạn một đoạn script Python tự động hóa tác vụ này."
  },
  {
    "id": 136,
    "chapter": 5,
    "source_number": 82,
    "question": "ChatGPT có thể hỗ trợ những ngôn ngữ lập trình nào dưới đây?",
    "options": {
      "A": "Python",
      "B": "C++",
      "C": "Java",
      "D": "Tất cả các đáp án trên"
    },
    "answer": "D",
    "explanation": "ChatGPT hỗ trợ hầu hết các ngôn ngữ lập trình phổ biến hiện nay như Python, C++, Java, JavaScript, C#..."
  },
  {
    "id": 137,
    "chapter": 5,
    "source_number": 83,
    "question": "Nếu muốn ChatGPT thiết kế hệ thống quản lý bán hàng đơn giản, bạn nên yêu cầu thế nào?",
    "options": {
      "A": "Cho mình phần mềm bán hàng",
      "B": "Thiết kế giúp mình hệ thống quản lý bán hàng với các chức năng: thêm, sửa, xóa, tìm kiếm",
      "C": "Chỉ cần mình biết sơ qua thôi",
      "D": "Mình không cần code, chỉ cần thiết kế file Word"
    },
    "answer": "B",
    "explanation": "Liệt kê rõ các chức năng cốt lõi (thêm, sửa, xóa, tìm kiếm) giúp ChatGPT thiết kế hệ thống quản lý bán hàng sát nhu cầu."
  },
  {
    "id": 138,
    "chapter": 5,
    "source_number": 84,
    "question": "ChatGPT có thể giúp bạn xử lý lỗi nào sau đây?",
    "options": {
      "A": "Lỗi cú pháp (syntax error)",
      "B": "Lỗi logic",
      "C": "Lỗi runtime (thời gian chạy)",
      "D": "Tất cả các lỗi trên"
    },
    "answer": "D",
    "explanation": "ChatGPT có thể hỗ trợ phát hiện và sửa cả lỗi cú pháp (syntax), lỗi logic lẫn lỗi trong quá trình chạy (runtime)."
  },
  {
    "id": 139,
    "chapter": 5,
    "source_number": 85,
    "question": "Để viết một script Python gửi email tự động, ChatGPT cần gì?",
    "options": {
      "A": "Địa chỉ email mẫu và nội dung cần gửi",
      "B": "Tài khoản ngân hàng",
      "C": "Thẻ căn cước công dân",
      "D": "Mã nguồn game"
    },
    "answer": "A",
    "explanation": "Để viết script gửi email tự động, ChatGPT chỉ cần biết cấu trúc/địa chỉ mẫu và nội dung cần gửi (tuyệt đối không cung cấp mật khẩu thật hay thông tin nhạy cảm)."
  },
  {
    "id": 140,
    "chapter": 5,
    "source_number": 86,
    "question": "Đâu là một ví dụ về tự động hóa đơn giản ChatGPT có thể giúp bạn tạo?",
    "options": {
      "A": "Gửi tin nhắn Zalo thủ công",
      "B": "Viết phần mềm kế toán quy mô lớn",
      "C": "Tạo script đổi đuôi file hàng loạt",
      "D": "Lập trình firmware vi điều khiển"
    },
    "answer": "C",
    "explanation": "Viết script đổi đuôi file hàng loạt là một ví dụ điển hình về tác vụ tự động hóa đơn giản mà ChatGPT thực hiện rất nhanh và chính xác."
  },
  {
    "id": 141,
    "chapter": 5,
    "source_number": 87,
    "question": "Khi yêu cầu ChatGPT sửa lỗi code, điều quan trọng là gì?",
    "options": {
      "A": "Cung cấp mật khẩu hệ thống",
      "B": "Dán đầy đủ đoạn mã và lỗi cụ thể",
      "C": "Dùng ảnh mô tả lỗi",
      "D": "Tắt phần mềm diệt virus"
    },
    "answer": "B",
    "explanation": "Cung cấp đầy đủ đoạn mã liên quan và thông báo lỗi cụ thể giúp ChatGPT khoanh vùng chính xác dòng code bị lỗi."
  },
  {
    "id": 142,
    "chapter": 5,
    "source_number": 88,
    "question": "Gợi ý nào là đúng khi dùng ChatGPT để gợi ý thuật toán?",
    "options": {
      "A": "Đưa ví dụ cụ thể và yêu cầu hiệu suất rõ ràng",
      "B": "Nói đại khái: “giúp mình nhanh hơn”",
      "C": "Không cần mô tả chi tiết đầu vào",
      "D": "Chỉ cần cho biết tên đề bài"
    },
    "answer": "A",
    "explanation": "Đưa ra ví dụ đầu vào/đầu ra cụ thể kèm yêu cầu về hiệu suất (độ phức tạp thời gian/bộ nhớ) giúp ChatGPT chọn thuật toán tốt nhất."
  },
  {
    "id": 143,
    "chapter": 5,
    "source_number": 89,
    "question": "Phương pháp nào thường được sử dụng để kiểm tra hiệu quả của nội dung đã sáng tạo?",
    "options": {
      "A": "Thăm dò ý kiến bạn bè",
      "B": "Phân tích số liệu từ các công cụ phân tích",
      "C": "Thử nghiệm ngẫu nhiên",
      "D": "Không cần kiểm tra"
    },
    "answer": "B",
    "explanation": "Đánh giá hiệu quả nội dung cần dựa trên số liệu thực tế (lượt xem, tương tác, chuyển đổi) từ các công cụ phân tích (Analytics)."
  },
  {
    "id": 144,
    "chapter": 5,
    "source_number": 90,
    "question": "Để sáng tác nhạc bằng ChatGPT, người dùng cần điều chỉnh gì để có kết quả tốt nhất?",
    "options": {
      "A": "Tăng cường độ sáng tạo trong lời bài hát",
      "B": "Cung cấp prompt chi tiết và rõ ràng",
      "C": "Chỉ định rõ nghệ sĩ sẽ thể hiện",
      "D": "Đối tượng người nghe không cần quan tâm"
    },
    "answer": "B",
    "explanation": "Prompt càng chi tiết và rõ ràng về chủ đề, nhịp điệu, cảm xúc thì lời bài hát ChatGPT tạo ra càng chất lượng."
  },
  {
    "id": 145,
    "chapter": 5,
    "source_number": 91,
    "question": "Trong sáng tác nhạc, lý do việc sử dụng công nghệ AI như ChatGPT và Suno ngày càng phổ biến là gì?",
    "options": {
      "A": "Chi phí thấp hơn so với nhạc sĩ truyền thống",
      "B": "Tạo ra âm nhạc dễ dàng và nhanh chóng",
      "C": "Không cần kinh nghiệm âm nhạc",
      "D": "Tất cả các lý do trên"
    },
    "answer": "D",
    "explanation": "AI tạo nhạc ngày càng phổ biến nhờ chi phí thấp, tốc độ nhanh và cho phép cả những người không chuyên về nhạc lý cũng có thể sáng tác."
  },
  {
    "id": 146,
    "chapter": 5,
    "source_number": 92,
    "question": "Trong trình bày bài hát, điều nào có thể góp phần làm cho một bài hát dễ nhớ và dễ hát theo?",
    "options": {
      "A": "Một giai điệu phức tạp",
      "B": "Điệp khúc lặp lại",
      "C": "Ngôn từ khó hiểu",
      "D": "Không có tiêu đề"
    },
    "answer": "B",
    "explanation": "Điệp khúc lặp lại với giai điệu bắt tai là yếu tố quan trọng nhất giúp bài hát dễ nhớ và dễ hát theo."
  },
  {
    "id": 147,
    "chapter": 5,
    "source_number": 93,
    "question": "Tên thương hiệu cần phải có đặc điểm nào để dễ nhớ?",
    "options": {
      "A": "Dài và phức tạp",
      "B": "Ngắn gọn và dễ phát âm",
      "C": "Không có ý nghĩa",
      "D": "Có nhiều ký tự đặc biệt"
    },
    "answer": "B",
    "explanation": "Tên thương hiệu ngắn gọn, dễ đọc, dễ phát âm sẽ giúp khách hàng nhanh chóng ghi nhớ và truyền miệng."
  },
  {
    "id": 148,
    "chapter": 5,
    "source_number": 94,
    "question": "Một tiêu đề truyền thông hiệu quả cần có đặc điểm gì?",
    "options": {
      "A": "Dài và phức tạp",
      "B": "Gây tò mò và thu hút sự chú ý",
      "C": "Khó hiểu",
      "D": "Chỉ tập trung vào sản phẩm cụ thể"
    },
    "answer": "B",
    "explanation": "Tiêu đề truyền thông hiệu quả cần khơi gợi sự tò mò và thu hút sự chú ý của người đọc ngay từ giây đầu tiên."
  },
  {
    "id": 149,
    "chapter": 5,
    "source_number": 95,
    "question": "Yếu tố nào làm cho tên thương hiệu trở nên độc đáo?",
    "options": {
      "A": "Dễ phát âm và độc quyền",
      "B": "Càng dài càng tốt",
      "C": "Có nhiều từ ngữ lạ",
      "D": "Liên quan đến một lĩnh vực hoàn toàn khác"
    },
    "answer": "A",
    "explanation": "Sự kết hợp giữa tính dễ phát âm và tính độc quyền (không trùng lặp) tạo nên bản sắc độc đáo cho tên thương hiệu."
  },
  {
    "id": 150,
    "chapter": 5,
    "source_number": 96,
    "question": "Một chiến dịch sáng tạo nội dung thành công thường cần phải có yếu tố nào?",
    "options": {
      "A": "Không cần kế hoạch cụ thể",
      "B": "Đối tượng mục tiêu rõ ràng",
      "C": "Duy nhất một loại nội dung",
      "D": "Nội dung không cần đo lường hiệu quả"
    },
    "answer": "B",
    "explanation": "Xác định rõ đối tượng mục tiêu là nền tảng để mọi thông điệp và kênh triển khai trong chiến dịch nội dung đi đúng hướng."
  },
  {
    "id": 151,
    "chapter": 5,
    "source_number": 97,
    "question": "Khi sử dụng AI để hỗ trợ soạn thảo văn bản hành chính, nguyên tắc nào sau đây là quan trọng nhất?",
    "options": {
      "A": "Sử dụng kết quả từ AI mà không cần kiểm tra lại",
      "B": "Chỉnh sửa câu văn cho hoa mỹ hơn",
      "C": "Kiểm tra và hiệu chỉnh nội dung trước khi sử dụng",
      "D": "Yêu cầu AI làm mọi công việc thay con người"
    },
    "answer": "C",
    "explanation": "Khi dùng AI soạn văn bản hành chính, nguyên tắc quan trọng nhất là luôn kiểm tra, đối chiếu quy định và hiệu chỉnh trước khi ban hành."
  },
  {
    "id": 152,
    "chapter": 5,
    "source_number": 98,
    "question": "Khi dùng ChatGPT để soạn thảo CV, điều quan trọng nhất là gì?",
    "options": {
      "A": "Sao chép nội dung của người khác",
      "B": "Nhập dữ liệu càng dài càng tốt",
      "C": "Cung cấp thông tin cá nhân rõ ràng, đúng thực tế",
      "D": "Yêu cầu viết chung chung, AI sẽ tự đoán"
    },
    "answer": "C",
    "explanation": "CV phản ánh năng lực thật của ứng viên, do đó cần cung cấp thông tin cá nhân trung thực, rõ ràng để ChatGPT trình bày chuyên nghiệp."
  },
  {
    "id": 153,
    "chapter": 5,
    "source_number": 99,
    "question": "Khi yêu cầu ChatGPT viết đơn xin nghỉ phép, nên làm gì để văn bản phù hợp hoàn cảnh?",
    "options": {
      "A": "Cung cấp thời gian, lý do và người nhận đơn cụ thể",
      "B": "Chỉ nêu ngày nghỉ, không cần lý do",
      "C": "Nhập đúng mẫu có sẵn của cơ quan",
      "D": "Không cần chỉnh sửa, dùng nguyên văn AI viết"
    },
    "answer": "A",
    "explanation": "Đơn xin nghỉ phép cần có đầy đủ thời gian nghỉ, lý do và người nhận đơn cụ thể để văn bản trang trọng và đúng hoàn cảnh."
  },
  {
    "id": 154,
    "chapter": 5,
    "source_number": 100,
    "question": "Khi dùng ChatGPT để viết hợp đồng, người dùng cần lưu ý điều gì?",
    "options": {
      "A": "Không cần kiểm tra điều khoản pháp lý",
      "B": "Chỉ sử dụng với hợp đồng lớn",
      "C": "Dùng AI để phác thảo, sau đó tham khảo chuyên gia pháp lý",
      "D": "Chỉ áp dụng trong môi trường học thuật"
    },
    "answer": "C",
    "explanation": "Hợp đồng có giá trị ràng buộc pháp lý cao; chỉ nên dùng AI để phác thảo khung và luôn cần chuyên gia pháp lý rà soát lại."
  },
  {
    "id": 155,
    "chapter": 5,
    "source_number": 101,
    "question": "Một prompt hiệu quả khi yêu cầu ChatGPT viết đơn xin việc cần:",
    "options": {
      "A": "Ghi rõ ngành nghề, vị trí ứng tuyển, điểm mạnh cá nhân",
      "B": "Chỉ viết: “viết giúp tôi đơn xin việc”",
      "C": "Không cần thông tin cụ thể, AI sẽ tự hiểu",
      "D": "Dán mẫu đơn cũ để AI viết lại"
    },
    "answer": "A",
    "explanation": "Ghi rõ ngành nghề, vị trí ứng tuyển và điểm mạnh cá nhân giúp ChatGPT viết đơn xin việc thuyết phục và cá nhân hóa."
  },
  {
    "id": 156,
    "chapter": 5,
    "source_number": 102,
    "question": "Khi nhập nội dung để yêu cầu ChatGPT tóm tắt, bạn nên:",
    "options": {
      "A": "Gõ càng ngắn càng tốt",
      "B": "Cung cấp văn bản đầy đủ và yêu cầu rõ ràng",
      "C": "Chia nhỏ từng đoạn rồi sao chép nguyên văn",
      "D": "Chỉ đưa tiêu đề văn bản là đủ"
    },
    "answer": "B",
    "explanation": "Cung cấp đầy đủ văn bản gốc kèm yêu cầu cụ thể (độ dài, định dạng) giúp ChatGPT tóm tắt chính xác và không sót ý."
  },
  {
    "id": 157,
    "chapter": 5,
    "source_number": 103,
    "question": "Đâu là một prompt hiệu quả để ChatGPT tóm tắt?",
    "options": {
      "A": "“Hãy tóm tắt cái này.”",
      "B": "“Viết ngắn lại giúp tôi.”",
      "C": "“Làm sao để ngắn hơn?”",
      "D": "“Hãy tóm tắt văn bản sau theo 5 mục: thời gian, thành phần, nội dung, quyết định, người phụ trách.”"
    },
    "answer": "D",
    "explanation": "Prompt chỉ định rõ 5 đầu mục cần trích xuất giúp ChatGPT trình bày bản tóm tắt cuộc họp/văn bản khoa học và đầy đủ nhất."
  },
  {
    "id": 158,
    "chapter": 5,
    "source_number": 104,
    "question": "Khi sử dụng ChatGPT để viết kế hoạch, điều quan trọng nhất là gì?",
    "options": {
      "A": "Nhập thật nhiều từ khóa",
      "B": "Xác định rõ mục tiêu, nội dung, thời gian",
      "C": "Sao chép từ kế hoạch cũ",
      "D": "Để ChatGPT viết tự do"
    },
    "answer": "B",
    "explanation": "Xác định rõ mục tiêu, nội dung và mốc thời gian là cơ sở để ChatGPT lập bản kế hoạch khả thi và chi tiết."
  },
  {
    "id": 159,
    "chapter": 5,
    "source_number": 105,
    "question": "Khi yêu cầu ChatGPT viết báo cáo tiến độ công việc, bạn nên:",
    "options": {
      "A": "Nhập tên công ty là đủ",
      "B": "Nêu rõ thời gian, mục tiêu, hoạt động, kết quả, khó khăn",
      "C": "Chỉ gõ: “Viết báo cáo tuần này”",
      "D": "Đưa file Excel lên là xong"
    },
    "answer": "B",
    "explanation": "Báo cáo tiến độ cần đầy đủ các yếu tố: thời gian, mục tiêu, hoạt động đã làm, kết quả đạt được và khó khăn tồn đọng."
  },
  {
    "id": 160,
    "chapter": 5,
    "source_number": 106,
    "question": "Khi sử dụng ChatGPT để viết báo cáo công việc trong Word, người dùng cần làm gì để đảm bảo chất lượng nội dung?",
    "options": {
      "A": "Sao chép nguyên văn từ ChatGPT mà không kiểm tra",
      "B": "Chỉ sử dụng báo cáo mẫu cũ mà không cần AI",
      "C": "Rà soát, chỉnh sửa nội dung do AI gợi ý để phù hợp ngữ cảnh thực tế",
      "D": "Gửi báo cáo ngay sau khi AI hoàn thành"
    },
    "answer": "C",
    "explanation": "Luôn rà soát và chỉnh sửa nội dung từ ChatGPT để đảm bảo số liệu chính xác và văn phong phù hợp với thực tế cơ quan."
  },
  {
    "id": 161,
    "chapter": 5,
    "source_number": 107,
    "question": "Sinh viên muốn dùng ChatGPT để tạo một ứng dụng ghi chú đơn giản. Tiêu chí nào quan trọng nhất để đánh giá chất lượng hỗ trợ từ ChatGPT?",
    "options": {
      "A": "Đoạn mã càng dài càng tốt",
      "B": "Giao diện phải dùng React hoặc Vue",
      "C": "Tính đơn giản, hoạt động đúng, dễ hiểu và dễ sửa đổi",
      "D": "Mã có sử dụng thư viện phức tạp"
    },
    "answer": "C",
    "explanation": "Với ứng dụng ghi chú đơn giản cho sinh viên, tiêu chí quan trọng nhất là code chạy đúng, đơn giản, dễ hiểu và dễ bảo trì/sửa đổi."
  },
  {
    "id": 162,
    "chapter": 5,
    "source_number": 108,
    "question": "Khi sử dụng ChatGPT để học lập trình, đâu là dấu hiệu cho thấy sinh viên đang học thụ động, không hiệu quả?",
    "options": {
      "A": "Thường xuyên yêu cầu ChatGPT giải thích mã",
      "B": "Tự chỉnh sửa mã sau khi được ChatGPT gợi ý",
      "C": "Copy toàn bộ mã mà không đọc và hiểu",
      "D": "Hỏi nhiều lần để rõ hơn từng chức năng"
    },
    "answer": "C",
    "explanation": "Sao chép toàn bộ mã nguồn mà không đọc hiểu là dấu hiệu học thụ động, khiến sinh viên không phát triển được tư duy lập trình."
  },
  {
    "id": 163,
    "chapter": 5,
    "source_number": 109,
    "question": "Giả sử ChatGPT đưa ra hai đoạn mã khác nhau giải cùng một bài toán. Cách tốt nhất để đánh giá đoạn mã nào tối ưu hơn là gì?",
    "options": {
      "A": "Đo độ dài của đoạn mã",
      "B": "Chọn đoạn nào dễ nhớ hơn",
      "C": "So sánh về hiệu suất, tính dễ hiểu, khả năng mở rộng và độ an toàn",
      "D": "Chọn đoạn mã sử dụng nhiều thư viện nhất"
    },
    "answer": "C",
    "explanation": "Đánh giá mã nguồn tối ưu cần xem xét toàn diện các yếu tố kỹ thuật: hiệu suất, tính dễ đọc, khả năng mở rộng và độ an toàn."
  },
  {
    "id": 164,
    "chapter": 5,
    "source_number": 110,
    "question": "Một sinh viên muốn tạo công cụ nhập điểm sinh viên từ Excel và phân loại theo học lực. Cách sử dụng ChatGPT nào là kém hiệu quả nhất?",
    "options": {
      "A": "Mô tả chi tiết yêu cầu và định dạng file Excel",
      "B": "Cung cấp mẫu dữ liệu và hỏi cách xử lý",
      "C": "Chỉ nói “giúp tôi làm phần mềm tính điểm” mà không mô tả gì thêm",
      "D": "Yêu cầu tạo hàm phân loại học lực và giải thích cách dùng"
    },
    "answer": "C",
    "explanation": "Đưa yêu cầu quá chung chung mà không mô tả định dạng dữ liệu hay quy tắc phân loại là cách dùng ChatGPT kém hiệu quả nhất."
  },
  {
    "id": 165,
    "chapter": 5,
    "source_number": 111,
    "question": "Sinh viên có thể đánh giá hiệu quả của ChatGPT khi hỗ trợ học lập trình dựa trên tiêu chí nào sau đây?",
    "options": {
      "A": "Tốc độ trả lời",
      "B": "Độ dài của mã",
      "C": "Mức độ giúp sinh viên hiểu và tự chỉnh sửa đoạn mã đó",
      "D": "ChatGPT có dùng từ ngữ chuyên ngành hay không"
    },
    "answer": "C",
    "explanation": "Hiệu quả học lập trình với AI được đo bằng việc sinh viên có thực sự hiểu bản chất và tự chủ chỉnh sửa được đoạn mã hay không."
  },
  {
    "id": 166,
    "chapter": 5,
    "source_number": 112,
    "question": "Với yêu cầu “Viết Python script tự động đổi tên file trong thư mục”, ChatGPT sẽ hỗ trợ gì?",
    "options": {
      "A": "Gợi ý phần mềm rename",
      "B": "Chặn quyền truy cập",
      "C": "Viết đoạn script tự động hóa",
      "D": "Yêu cầu nâng cấp RAM"
    },
    "answer": "C",
    "explanation": "ChatGPT sẽ tạo ra đoạn mã Python (sử dụng thư viện như os/pathlib) giúp tự động hóa việc đổi tên hàng loạt file trong thư mục."
  },
  {
    "id": 167,
    "chapter": 5,
    "source_number": 113,
    "question": "Nếu muốn ChatGPT thiết kế hệ thống quản lý bán hàng đơn giản, bạn nên yêu cầu thế nào?",
    "options": {
      "A": "Cho mình phần mềm bán hàng",
      "B": "Thiết kế giúp mình hệ thống quản lý bán hàng với các chức năng: thêm, sửa, xóa, tìm kiếm",
      "C": "Chỉ cần mình biết sơ qua thôi",
      "D": "Mình không cần code, chỉ cần thiết kế file Word"
    },
    "answer": "B",
    "explanation": "Mô tả rõ các chức năng CRUD cơ bản (thêm, sửa, xóa, tìm kiếm) giúp ChatGPT thiết kế hệ thống quản lý bán hàng đầy đủ và đúng ý."
  },
  {
    "id": 168,
    "chapter": 5,
    "source_number": 114,
    "question": "ChatGPT có thể làm gì trong hoạt động giải trí?",
    "options": {
      "A": "Chỉ trả lời câu hỏi học thuật",
      "B": "Viết thơ, kể chuyện cười, tạo trò chơi nhỏ",
      "C": "Chỉ hỗ trợ lập trình",
      "D": "Không dùng để giải trí"
    },
    "answer": "B",
    "explanation": "Trong lĩnh vực giải trí, ChatGPT có thể sáng tác thơ, kể chuyện cười, đố vui hoặc tạo các trò chơi tương tác bằng văn bản."
  },
  {
    "id": 169,
    "chapter": 5,
    "source_number": 115,
    "question": "Loại nội dung nào sau đây không phù hợp để yêu cầu ChatGPT trong giải trí?",
    "options": {
      "A": "Viết đoạn rap vui nhộn",
      "B": "Kể chuyện ma có kết thúc bất ngờ",
      "C": "Đọc hiểu bài báo khoa học chuyên ngành",
      "D": "Tạo trò chơi đoán chữ cái"
    },
    "answer": "C",
    "explanation": "Đọc hiểu bài báo khoa học chuyên ngành thuộc mục đích học thuật/nghiên cứu, không phải nội dung giải trí."
  },
  {
    "id": 170,
    "chapter": 5,
    "source_number": 116,
    "question": "Khi yêu cầu ChatGPT tạo một trò chơi đơn giản, bạn nên:",
    "options": {
      "A": "Giao lệnh phức tạp và dài",
      "B": "Ghi rõ loại trò chơi và luật chơi mong muốn",
      "C": "Chỉ viết một từ khóa ngẫu nhiên",
      "D": "Không cần hướng dẫn gì cả"
    },
    "answer": "B",
    "explanation": "Ghi rõ thể loại trò chơi và luật chơi mong muốn giúp ChatGPT thiết lập kịch bản trò chơi mạch lạc và thú vị hơn."
  }
];
