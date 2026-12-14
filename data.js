'use strict';
/* ===== NỘI DUNG BÀI HỌC & CÂU HỎI — Công nghệ 4 (Kết nối tri thức) =====
   Bố/mẹ có thể sửa chữ trong file này mà không cần biết lập trình.
   Mỗi bài: lý thuyết (theory) gồm nhiều "trang", và luyện tập (practice) gồm các câu hỏi. */

// Hàm tạo câu hỏi: M = chọn 1 đáp án, T = đúng/sai, X = chọn nhiều đáp án, O = sắp xếp thứ tự, P = nối cặp
const M=(q,o,a,why)=>({t:'mcq',q,o,a,why});
const T=(q,a,why)=>({t:'tf',q,a,why});
const X=(q,o,a,why)=>({t:'multi',q,o,a,why});
const O=(q,items,why)=>({t:'order',q,items,why});
const P=(q,pairs,why)=>({t:'match',q,pairs,why});

const LESSONS=[
{
  id:1,title:'Lợi ích của hoa, cây cảnh đối với đời sống',short:'Lợi ích của hoa, cây cảnh',emoji:'💐',color:'#c4953a',bg:'#fbefc9',min:12,
  goals:['Nêu được lợi ích của hoa và cây cảnh đối với đời sống','Chăm sóc, bảo vệ hoa và cây cảnh'],
  theory:[
   {h:'Hoa, cây cảnh giúp ích gì cho chúng ta?',e:'🌼',pts:['Hoa, cây cảnh có 5 lợi ích chính','Trang trí cảnh quan','Làm sạch không khí','Cung cấp oxygen (O₂)','Thể hiện tình cảm','Một số lợi ích khác'],dog:'Cùng mình khám phá 5 món quà mà hoa và cây cảnh dành cho chúng ta nhé!'},
   {h:'1. Trang trí cảnh quan',e:'🏡',pts:['Hoa, cây cảnh trang trí nhà ở, trường học, nơi làm việc, khu vui chơi, đường phố…','Mang lại không gian xanh mát, nhiều màu sắc, hương thơm','Giúp con người gần gũi với thiên nhiên'],dog:'Nhìn đâu cũng thấy hoa đẹp, em có thấy vui không nào?'},
   {h:'2. Làm sạch không khí',e:'🌬️',pts:['Nhiều loại hoa, cây cảnh hấp thụ khí có mùi hôi và khí độc','Mang lại bầu không khí trong lành, tươi mát','Ví dụ: cây kim tiền, lan ý, ngọc ngân, lưỡi hổ, nha đam, vạn niên thanh, trầu bà, dây nhện…'],dog:'Cây cảnh giống như chiếc máy lọc không khí xanh của gia đình đó!'},
   {h:'3. Cung cấp oxygen (O₂) cho con người',e:'💨',pts:['Khi quang hợp, cây lấy khí carbon dioxide (CO₂) từ không khí và tạo ra khí oxygen (O₂)','Oxygen cung cấp cho hoạt động hô hấp (hít thở) của con người và động vật','Mở rộng: ban đêm đa số hoa và cây cảnh hấp thụ oxygen, thải carbon dioxide. Vì vậy không đặt nhiều hoa, cây cảnh trong phòng ngủ đóng kín cửa'],dog:'Cây ăn khí CO₂ rồi nhả khí O₂ cho em thở. Cảm ơn cây xanh nhé!',tip:'Ban đêm cây "thở ngược" nên phòng ngủ đóng kín không đặt nhiều cây.'},
   {h:'4. Thể hiện tình cảm',e:'💝',pts:['Hoa dùng trong dịp chúc mừng 8-3 (Quốc tế Phụ nữ), 20-11 (Nhà giáo Việt Nam), sinh nhật, khai trương','Hoa đẹp, thơm thể hiện lời chúc mừng, lòng biết ơn, sự quan tâm, tình yêu thương','Tặng hoa dịp lễ, Tết để chúc mừng hoặc bày tỏ tình cảm','Khi tặng hoa cần nói lời chúc lịch sự; khi nhận hoa cần chăm sóc hoa/cây sau khi nhận'],dog:'Một bó hoa nhỏ cũng chứa cả tấm lòng đó!'},
   {h:'5. Một số lợi ích khác',e:'🧴',pts:['Làm thuốc chữa bệnh: hoa cúc, hoa sen, hoa nhài…','Làm nước hoa: hoa hồng, hoa oải hương…','Trồng và chăm sóc hoa giúp rèn luyện sức khỏe, yêu thiên nhiên, mang lại niềm vui và lợi ích kinh tế','Vì vậy chúng ta cần yêu quý, trồng, chăm sóc và bảo vệ hoa, cây cảnh'],dog:'Nhớ nhé: yêu quý, trồng, chăm sóc và bảo vệ hoa, cây cảnh!'}
  ],
  mnemonic:'5 món quà của hoa: 🏡 Đẹp nhà – 🌬️ Sạch khí – 💨 Cho O₂ – 💝 Gửi tình – 🧴 Thuốc & nước hoa',
  practice:[
   M('Hoa, cây cảnh được dùng để trang trí ở những nơi nào?',['Chỉ ở nhà ở','Nhà ở, trường học, nơi làm việc, khu vui chơi, đường phố','Chỉ ở công viên','Chỉ ở bệnh viện'],1,'Hoa, cây cảnh trang trí nhiều nơi: nhà ở, trường học, nơi làm việc, khu vui chơi, đường phố… giúp không gian xanh mát và gần gũi thiên nhiên.'),
   M('Nhiều loại hoa, cây cảnh có khả năng hấp thụ loại khí nào để làm sạch không khí?',['Khí có mùi hôi và khí độc','Khí oxygen','Hơi nước','Khí nitrogen'],0,'Cây cảnh hấp thụ khí có mùi hôi và khí độc, mang lại bầu không khí trong lành, tươi mát.'),
   M('Khi quang hợp, cây lấy khí nào và tạo ra khí nào?',['Lấy CO₂, tạo ra O₂','Lấy O₂, tạo ra CO₂','Lấy O₂, tạo ra O₂','Lấy CO₂, tạo ra CO₂'],0,'Khi quang hợp, cây lấy khí carbon dioxide (CO₂) từ không khí và tạo ra khí oxygen (O₂) cung cấp cho con người và động vật hô hấp.'),
   T('Ban đêm, đa số hoa và cây cảnh hấp thụ khí oxygen và thải ra khí carbon dioxide.',true,'Đúng. Vì vậy chúng ta không đặt nhiều hoa, cây cảnh trong phòng ngủ đóng kín cửa.'),
   P('Nối ý với lợi ích của hoa, cây cảnh:',[['Ngày 8-3','Chúc mừng Quốc tế Phụ nữ'],['Ngày 20-11','Kỉ niệm ngày Nhà giáo Việt Nam'],['Hoa cúc, hoa sen, hoa nhài','Có thể làm thuốc chữa bệnh'],['Hoa hồng, hoa oải hương','Có thể làm nước hoa']],'Hoa dùng để chúc mừng 8-3 và 20-11; hoa cúc, sen, nhài làm thuốc; hoa hồng, oải hương làm nước hoa.'),
   X('Chọn các cây cảnh có khả năng làm sạch không khí:',['Cây lưỡi hổ','Cây lan ý','Cây trầu bà','Chiếc bàn gỗ'],[0,1,2],'Lưỡi hổ, lan ý, trầu bà đều là cây cảnh làm sạch không khí. Chiếc bàn gỗ không phải là cây.'),
   M('Khi được tặng hoa, em nên làm gì?',['Nói lời cảm ơn lịch sự và chăm sóc hoa','Vứt hoa đi','Giấu hoa vào tủ','Không nói gì'],0,'Khi nhận hoa cần nói lời cảm ơn lịch sự và chăm sóc hoa/cây sau khi nhận.'),
   T('Chúng ta nên đặt thật nhiều hoa, cây cảnh trong phòng ngủ đóng kín cửa.',false,'Sai. Ban đêm cây hấp thụ oxygen và thải carbon dioxide nên không đặt nhiều cây trong phòng ngủ đóng kín cửa.'),
   O('Sắp xếp đúng quá trình cây cho chúng ta khí oxygen:',['Cây lấy khí carbon dioxide (CO₂) từ không khí','Cây quang hợp','Cây tạo ra khí oxygen (O₂)','Người và động vật hít thở khí oxygen'],'Cây lấy CO₂ → quang hợp → tạo ra O₂ → người và động vật hít thở O₂.')
  ]
},
{
  id:2,title:'Một số loại hoa, cây cảnh phổ biến',short:'Một số loại hoa, cây cảnh',emoji:'🌹',color:'#d4803a',bg:'#fde3cc',min:15,
  goals:['Nhận biết được một số loại hoa phổ biến','Nhận biết được một số loại cây cảnh phổ biến'],
  theory:[
   {h:'Hoa hồng 🌹',e:'🌹',pts:['Cây hoa hồng có thân có gai','Lá màu xanh, mép lá có hình răng cưa','Hoa có nhiều màu sắc (đỏ, xanh, vàng, hồng, đen, trắng…), mọc đơn lẻ hoặc mọc thành chùm','Nở quanh năm, có hương thơm, là biểu tượng của tình yêu; dùng làm nước hoa, trà…'],dog:'Hoa hồng đẹp nhưng nhớ coi chừng gai nhé!',tip:'Hồng = thân có GAI, lá răng cưa.'},
   {h:'Hoa đào 🌸',e:'🌸',pts:['Trồng phổ biến ở miền Bắc','Thường có màu đỏ, màu trắng hoặc màu hồng nhạt, nở vào mùa xuân','Đào bích: hoa rải đều khắp các cành, kể cả cành tăm nhỏ xíu; hoa kép, màu đỏ thắm','Đào phai: hoa màu nhạt, phơn phớt hồng; có loại cánh kép, có loại cánh đơn, trông mỏng manh và thanh nhã'],dog:'Tết đến là miền Bắc rực rỡ hoa đào đó!',tip:'Đào = miền Bắc. Bích đỏ thắm – Phai hồng nhạt.'},
   {h:'Hoa mai 🌼',e:'🌼',pts:['Trồng phổ biến ở miền Nam','Hoa thường có màu vàng và màu trắng, nở vào mùa xuân','Dịp Tết Nguyên đán, cành đào hoặc cành mai trang trí nhà cửa, tô điểm cho không gian ngày Tết thêm ấm cúng, tươi vui','Tượng trưng cho sự may mắn, hạnh phúc'],dog:'Miền Bắc có đào, miền Nam có mai. Em nhớ chưa?',tip:'Mai = miền Nam, vàng rực.'},
   {h:'Hoa sen 🪷',e:'🪷',pts:['Cây hoa sen sống dưới nước, hoa nở vào mùa hè, cánh hoa thường có màu hồng, trắng; nhị hoa màu vàng','Thường trồng ở trong đầm, ao, hồ','Lá xanh, bông trắng lại chen nhị vàng','Các bộ phận: hạt sen, ngó sen dùng chế biến món ăn; lá sen và tâm sen dùng làm thuốc chữa bệnh'],dog:'"Trong đầm gì đẹp bằng sen" – em đã nghe câu ca dao này chưa?',tip:'Sen = dưới nước, nở mùa hè.'},
   {h:'Cây xương rồng và cây thiết mộc lan',e:'🌵',pts:['Xương rồng: mọc thành bụi, lá có dạng gai, mức độ thoát hơi nước thấp','Xương rồng ưa sáng, không yêu cầu nhiều nước','Thiết mộc lan: thuộc loại cây gỗ thân cột; lá mọc thành hình nơ, bóng mượt và có màu sẫm','Điều đặc biệt: khi bị cắt hoặc cưa thì thiết mộc lan sẽ đâm chồi'],dog:'Xương rồng "uống" rất ít nước, còn thiết mộc lan thì rất kiên cường!',tip:'Xương rồng: GAI – ưa sáng – ít nước.'},
   {h:'Cây sống đời và cây sanh',e:'🌿',pts:['Sống đời: cây bụi thấp, thân tròn nhẵn; các lá mọc đối xứng nhau; phiến lá dày và mọng nước, màu xanh đậm','Sống đời có hoa màu đỏ hoặc màu hồng, nở thành từng cụm trên ngọn; ưa nắng nhưng vẫn phát triển tốt ở bóng râm','Cây sanh: thuộc dạng thân gỗ, có tuổi thọ lâu năm, chiều cao trung bình từ 15–20m','Cây sanh sinh trưởng mạnh, ra nhiều vành lá và nhánh; tán lá rậm rạp, um tùm, xanh tốt'],dog:'Sống đời – tên nghe thật hay, vì cây rất khỏe và bền!',tip:'Sanh cao 15–20m, tán um tùm.'},
   {h:'Cây cọ cảnh và cây trạng nguyên',e:'🌴',pts:['Cọ cảnh: nhỏ hơn, cao trung bình 0,5–2m; thân gỗ màu xám, có vết sẹo do cành già rụng để lại','Lá cọ quạt có mép răng cưa, bề mặt xếp nếp và có gân hình chân vịt; cuống lá thon dài, có gai nhọn mọc dọc','Trạng nguyên: loại cây cảnh bụi, thân gỗ nhỏ, thường cao 0,6–4m','Lá trạng nguyên màu đỏ ở phía trên, sau đó chuyển dần thành màu xanh khi trưởng thành; lá có hình răng cưa'],dog:'Muốn nhận ra cây, hãy nhìn thân, lá và hoa của chúng!',tip:'Cọ: lá QUẠT, chân vịt. Trạng nguyên: lá ĐỎ ở trên.'}
  ],
  mnemonic:'Hồng có gai 🌹 – Đào miền Bắc 🌸 – Mai miền Nam 🌼 – Sen dưới nước 🪷. Nhìn thân, lá, hoa để nhận ra cây!',
  practice:[
   M('Đặc điểm nào đúng với cây hoa hồng?',['Thân có gai, lá xanh mép răng cưa','Thân không có gai, lá hình kim','Chỉ nở hoa màu vàng','Sống dưới nước'],0,'Cây hoa hồng có thân có gai; lá màu xanh, mép lá hình răng cưa; hoa có nhiều màu sắc.'),
   P('Nối loại hoa với đặc điểm:',[['Hoa đào','Phổ biến ở miền Bắc, nở mùa xuân'],['Hoa mai','Phổ biến ở miền Nam, màu vàng'],['Hoa sen','Sống dưới nước, nở mùa hè'],['Hoa hồng','Thân có gai, nở quanh năm']],'Đào: miền Bắc. Mai: miền Nam, màu vàng. Sen: sống dưới nước, nở mùa hè. Hồng: thân có gai.'),
   M('Hoa sen thường được trồng ở đâu và nở vào mùa nào?',['Đầm, ao, hồ; nở mùa hè','Sa mạc; nở mùa đông','Trên núi cao; nở mùa thu','Trong chậu khô; nở mùa xuân'],0,'Cây hoa sen sống dưới nước, thường trồng trong đầm, ao, hồ và nở vào mùa hè.'),
   M('Cây cảnh nào có lá dạng gai, ưa sáng và không cần nhiều nước?',['Xương rồng','Cây sanh','Cọ cảnh','Cây trạng nguyên'],0,'Xương rồng mọc thành bụi, lá dạng gai, thoát hơi nước thấp, ưa sáng, không cần nhiều nước.'),
   M('Cây nào có lá màu đỏ ở phía trên, sau đó chuyển dần sang màu xanh khi trưởng thành?',['Cây trạng nguyên','Cây xương rồng','Cây sống đời','Cây cọ cảnh'],0,'Lá cây trạng nguyên màu đỏ ở phía trên, chuyển dần thành xanh khi trưởng thành; lá có hình răng cưa.'),
   M('Cây nào có chiều cao trung bình 15–20m, tán lá rậm rạp, um tùm?',['Cây sanh','Cây trạng nguyên','Cây cọ cảnh','Cây xương rồng'],0,'Cây sanh thuộc dạng thân gỗ, tuổi thọ lâu năm, cao trung bình 15–20m, tán lá rậm rạp, um tùm.'),
   T('Cây thiết mộc lan khi bị cắt hoặc cưa sẽ đâm chồi.',true,'Đúng. Đây là đặc tính rất đặc biệt của cây thiết mộc lan.'),
   T('Hoa đào được trồng phổ biến ở miền Nam.',false,'Sai. Hoa đào trồng phổ biến ở miền Bắc; hoa mai mới trồng phổ biến ở miền Nam.'),
   P('Nối cây cảnh với đặc điểm nhận biết:',[['Cọ cảnh','Lá quạt, mép răng cưa, cuống có gai'],['Sống đời','Lá dày mọng nước, hoa thành cụm trên ngọn'],['Thiết mộc lan','Lá mọc hình nơ, bóng mượt, bị cắt vẫn đâm chồi'],['Xương rồng','Mọng nước, lá dạng gai, ưa sáng']],'Mỗi loại cây có đặc điểm riêng ở thân, lá, hoa giúp ta nhận biết chúng.')
  ]
},
{
  id:3,title:'Vật liệu và dụng cụ trồng hoa, cây cảnh trong chậu',short:'Vật liệu, dụng cụ trồng cây trong chậu',emoji:'🪴',color:'#c0453a',bg:'#fcd9d3',min:12,
  goals:['Trình bày được đặc điểm của một số loại chậu trồng hoa, cây cảnh','Nêu được một số loại giá thể dùng để trồng hoa, cây cảnh trong chậu','Mô tả được cách sử dụng một số dụng cụ trồng hoa, cây cảnh trong chậu'],
  theory:[
   {h:'1. Chậu trồng hoa, cây cảnh',e:'🪴',pts:['Làm từ gốm, sứ, nhựa, xi măng…','Dưới đáy chậu có lỗ thoát nước','Chậu có nhiều kích thước, màu sắc, kiểu dáng khác nhau để chúng ta lựa chọn','Chậu nhựa nhẹ, dễ di chuyển, không dễ vỡ'],dog:'Không có lỗ thoát nước thì rễ cây sẽ bị úng đó!',tip:'Chậu nào cũng cần LỖ thoát nước ở đáy.'},
   {h:'Chậu làm từ chai nhựa cũ ♻️',e:'♻️',pts:['Chậu cây có thể làm từ chai nhựa đã qua sử dụng','Việc này giúp tiết kiệm','Giảm rác thải nhựa','Tạo đồ dùng đẹp và góp phần bảo vệ môi trường'],dog:'Tái chế chai nhựa vừa vui vừa bảo vệ Trái Đất!'},
   {h:'2. Giá thể trồng cây',e:'🥥',pts:['Giá thể có thể làm từ xơ dừa, trấu hun, mùn cưa, than bùn… hoặc phối trộn từ nhiều thành phần','Giá thể giúp giữ ẩm, giữ cây đứng vững và cung cấp môi trường cho rễ phát triển'],dog:'Giá thể giống như "chiếc giường" mềm mại của rễ cây vậy.'},
   {h:'Một số loại giá thể phổ biến',e:'🌾',pts:['Giá thể hỗn hợp: phối trộn nhiều loại vật liệu; cung cấp dinh dưỡng, giữ ẩm và tạo độ thoáng cho cây','Giá thể mùn cưa: làm từ mùn cưa; nhẹ, tơi xốp, có khả năng giữ ẩm','Giá thể xơ dừa: làm từ vỏ quả dừa; nhẹ, tơi xốp, giữ ẩm tốt, giúp rễ cây phát triển','Giá thể trấu hun: làm từ vỏ trấu đốt trong điều kiện hạn chế không khí; nhẹ, tơi xốp, thoáng khí, giúp thoát nước tốt'],dog:'Xơ dừa từ vỏ dừa, trấu hun từ vỏ trấu – nghe là nhớ liền!',tip:'Giá thể đều NHẸ – TƠI XỐP.'},
   {h:'3. Dụng cụ trồng hoa, cây cảnh',e:'🧤',pts:['Xẻng nhỏ, găng tay làm vườn, bình tưới cây','Khi sử dụng dụng cụ cần đúng cách và đảm bảo an toàn lao động','Sau khi sử dụng cần vệ sinh và cất dọn gọn gàng'],dog:'Dụng cụ sạch sẽ, gọn gàng là học sinh ngoan!',tip:'Xẻng xúc – Găng bảo vệ tay – Bình tưới nước.'}
  ],
  mnemonic:'Chậu có LỖ ♻️ – Giá thể NHẸ & XỐP 🥥 – Dụng cụ: Xẻng, Găng, Bình 🧤',
  practice:[
   M('Dưới đáy chậu trồng cây cần có gì để cây không bị úng nước?',['Lỗ thoát nước','Nắp đậy kín','Bánh xe','Lớp keo dán'],0,'Dưới đáy chậu có lỗ thoát nước để nước thừa chảy ra, rễ cây không bị úng.'),
   M('Giá thể trồng cây có tác dụng gì?',['Giữ ẩm, giữ cây đứng vững, cung cấp môi trường cho rễ phát triển','Làm cây ngừng lớn','Thay thế ánh sáng mặt trời','Làm cây nở hoa ngay lập tức'],0,'Giá thể giúp giữ ẩm, giữ cây đứng vững và cung cấp môi trường cho rễ phát triển.'),
   M('Giá thể nào làm từ vỏ quả dừa, nhẹ, tơi xốp, giữ ẩm tốt?',['Xơ dừa','Trấu hun','Mùn cưa','Sỏi đá'],0,'Giá thể xơ dừa làm từ vỏ quả dừa; nhẹ, tơi xốp, giữ ẩm tốt, giúp rễ cây phát triển.'),
   T('Làm chậu cây từ chai nhựa đã qua sử dụng giúp tiết kiệm, giảm rác thải nhựa và bảo vệ môi trường.',true,'Đúng. Tái sử dụng chai nhựa vừa tiết kiệm vừa góp phần bảo vệ môi trường.'),
   X('Chậu trồng cây có thể được làm từ vật liệu nào?',['Gốm, sứ','Nhựa','Xi măng','Giấy báo'],[0,1,2],'Chậu có thể làm từ gốm, sứ, nhựa, xi măng… Giấy báo gặp nước sẽ nhanh hỏng nên không dùng làm chậu.'),
   P('Nối giá thể với đặc điểm:',[['Xơ dừa','Làm từ vỏ quả dừa'],['Trấu hun','Làm từ vỏ trấu đốt, thoáng khí, thoát nước tốt'],['Mùn cưa','Nhẹ, tơi xốp, giữ ẩm'],['Giá thể hỗn hợp','Phối trộn nhiều loại, thêm dinh dưỡng']],'Mỗi loại giá thể có đặc điểm riêng, nhưng đều nhẹ, tơi xốp và tốt cho rễ.'),
   M('Dụng cụ nào dùng để tưới nước cho cây trong chậu?',['Bình tưới cây','Xẻng nhỏ','Găng tay làm vườn','Cái búa'],0,'Bình tưới cây dùng để tưới nước; xẻng nhỏ dùng xúc giá thể; găng tay bảo vệ tay.'),
   M('Em muốn trồng một cây để bàn trong lớp. Em chọn chậu và giá thể nào?',['Chậu nhựa có lỗ thoát nước, có đĩa lót chậu và giá thể xơ dừa','Chậu xi măng thật nặng, không có lỗ thoát nước','Chậu thuỷ tinh kín, không lỗ','Không dùng chậu, đặt cây thẳng lên bàn'],0,'Chậu nhựa nhẹ, dễ di chuyển, không dễ vỡ; có lỗ thoát nước và đĩa lót. Giá thể xơ dừa nhẹ, tơi xốp, giữ ẩm tốt giúp cây phát triển.'),
   T('Sau khi dùng dụng cụ làm vườn, cần vệ sinh và cất dọn gọn gàng.',true,'Đúng. Dụng cụ cần được vệ sinh và cất dọn sau khi sử dụng.')
  ]
},
{
  id:4,title:'Gieo hạt hoa, cây cảnh trong chậu',short:'Gieo hạt hoa, cây cảnh trong chậu',emoji:'🌱',color:'#3d6fb6',bg:'#d5e4fa',min:12,
  goals:['Tóm tắt được nội dung các bước gieo hạt hoa, cây cảnh trong chậu','Sử dụng được một số dụng cụ cần thiết để gieo hạt','Thực hiện được việc gieo hạt hoa, cây cảnh trong chậu'],
  theory:[
   {h:'Xử lí hạt giống trước khi gieo',e:'💧',pts:['Ngâm hạt giống trong nước ấm','Nước ấm pha theo tỉ lệ: 2 phần nước sôi + 3 phần nước lạnh','Ngâm từ 2 giờ đến 5 giờ trước khi gieo'],dog:'Hạt cũng cần "tắm nước ấm" cho thức dậy đó!',tip:'2 sôi + 3 lạnh, ngâm 2–5 giờ.'},
   {h:'Các bước gieo hạt (1)',e:'🧺',pts:['Bước 1: Chuẩn bị vật liệu, vật dụng và dụng cụ gieo hạt','Bước 2: Cho giá thể vào chậu cho đến khi giá thể cách miệng chậu từ 2 cm đến 5 cm'],dog:'Chuẩn bị đầy đủ rồi mới bắt đầu nhé!'},
   {h:'Các bước gieo hạt (2)',e:'🌰',pts:['Bước 3: Gieo hạt giống đã được xử lí vào chậu. Sau khi gieo cần lấp giá thể kín hạt','Bước 4: Tưới nhẹ nước (dạng phun sương) lên bề mặt giá thể. Mỗi ngày tưới một đến hai lần vào sáng sớm và chiều mát'],dog:'Tưới phun sương nhẹ nhàng như mưa bụi, hạt sẽ không bị trôi.'},
   {h:'An toàn và vệ sinh',e:'🧹',pts:['Đảm bảo an toàn lao động và vệ sinh môi trường trong quá trình gieo hạt','Thu dọn dụng cụ và vệ sinh sạch sẽ sau khi gieo hạt','Theo dõi và chăm sóc hạt sau khi gieo'],dog:'Gieo hạt xong nhớ rửa tay và dọn gọn gàng nhé!',tip:'4 bước: Chuẩn bị – Cho giá thể – Gieo hạt – Tưới nước.'}
  ],
  mnemonic:'4 bước gieo hạt: 1️⃣ Chuẩn bị – 2️⃣ Cho giá thể – 3️⃣ Gieo hạt – 4️⃣ Tưới nước',
  practice:[
   O('Sắp xếp đúng các bước gieo hạt hoa, cây cảnh trong chậu:',['Chuẩn bị vật liệu, vật dụng, dụng cụ','Cho giá thể vào chậu','Gieo hạt rồi lấp giá thể kín hạt','Tưới nhẹ nước dạng phun sương'],'Thứ tự đúng: Bước 1 chuẩn bị → Bước 2 cho giá thể → Bước 3 gieo hạt → Bước 4 tưới nước.'),
   M('Khi cho giá thể vào chậu, giá thể cách miệng chậu bao nhiêu?',['Từ 2 cm đến 5 cm','10 cm đến 15 cm','Sát miệng chậu','Đầy tràn miệng chậu'],0,'Cho giá thể vào chậu cho đến khi cách miệng chậu từ 2 cm đến 5 cm.'),
   M('Xử lí hạt giống bằng cách ngâm trong nước ấm pha theo tỉ lệ nào?',['2 phần nước sôi + 3 phần nước lạnh','3 phần nước sôi + 2 phần nước lạnh','Toàn nước sôi','Toàn nước lạnh'],0,'Nước ấm pha theo tỉ lệ 2 phần nước sôi + 3 phần nước lạnh.'),
   M('Sau khi gieo hạt, nên tưới nước như thế nào?',['Tưới nhẹ dạng phun sương, 1–2 lần mỗi ngày vào sáng sớm và chiều mát','Đổ thật nhiều nước vào buổi trưa','Tưới 10 lần mỗi ngày','Không cần tưới'],0,'Tưới nhẹ nước (dạng phun sương) lên bề mặt giá thể, mỗi ngày một đến hai lần vào sáng sớm và chiều mát.'),
   M('Thời gian ngâm hạt giống trong nước ấm là:',['Từ 2 giờ đến 5 giờ','Khoảng 10 phút','Từ 24 giờ đến 48 giờ','Không cần ngâm'],0,'Ngâm hạt giống trong nước ấm từ 2 giờ đến 5 giờ trước khi gieo.'),
   T('Sau khi gieo hạt cần lấp giá thể kín hạt.',true,'Đúng. Sau khi gieo cần lấp giá thể kín hạt.'),
   M('Việc đầu tiên cần làm khi gieo hạt là gì?',['Chuẩn bị vật liệu, vật dụng và dụng cụ gieo hạt','Tưới nước','Gieo hạt','Lấp giá thể'],0,'Bước 1 luôn là chuẩn bị vật liệu, vật dụng và dụng cụ gieo hạt.'),
   T('Gieo hạt xong, em để nguyên dụng cụ bẩn, không cần dọn.',false,'Sai. Sau khi gieo hạt cần thu dọn dụng cụ và vệ sinh sạch sẽ.')
  ]
},
{
  id:5,title:'Trồng hoa, cây cảnh trong chậu',short:'Trồng hoa, cây cảnh trong chậu',emoji:'🌿',color:'#4a9a5b',bg:'#d6efd9',min:12,
  goals:['Tóm tắt được nội dung các bước trồng hoa, cây cảnh trong chậu','Sử dụng được một số dụng cụ cần thiết để trồng hoa, cây cảnh trong chậu','Thực hiện được việc trồng hoa, cây cảnh trong chậu'],
  theory:[
   {h:'Chuẩn bị trước khi trồng',e:'🧰',pts:['Cây giống khoẻ mạnh','Chậu và giá thể phù hợp','Xẻng nhỏ, bình tưới cây, găng tay làm vườn…'],dog:'Chọn cây khoẻ mạnh thì trồng mới nhanh lớn!'},
   {h:'Các bước trồng cây trong chậu (1)',e:'🪨',pts:['Bước 1: Chuẩn bị vật liệu, vật dụng và dụng cụ trồng hoa, cây cảnh','Bước 2: Sử dụng một tấm lưới nhỏ hay một viên sỏi có kích thước lớn hơn lỗ thoát nước đặt lên trên lỗ thoát nước ở đáy chậu','Bước 3: Cho một lượng giá thể vừa đủ vào chậu'],dog:'Tấm lưới hoặc viên sỏi giúp giá thể không bị trôi ra ngoài đó.'},
   {h:'Các bước trồng cây trong chậu (2)',e:'🌱',pts:['Bước 4: Đặt cây đứng thẳng ở giữa chậu, cho thêm giá thể vào chậu cho đến khi lấp kín gốc và rễ; dùng tay ấn nhẹ quanh gốc cây cho chắc chắn','Bước 5: Tưới nhẹ nước quanh gốc cây'],dog:'Đặt cây thẳng, ấn nhẹ tay cho chắc, rồi tưới nước nhé!'},
   {h:'An toàn và vệ sinh',e:'🧼',pts:['Đảm bảo an toàn lao động và vệ sinh môi trường trong quá trình trồng hoa, cây cảnh','Thu dọn dụng cụ và vệ sinh sạch sẽ sau khi trồng','Chăm sóc hoa, cây cảnh sau khi trồng'],dog:'Trồng xong cây, nhớ dọn dẹp thật sạch sẽ!',tip:'5 bước: Chuẩn bị – Chắn lỗ – Cho giá thể – Đặt cây – Tưới nước.'}
  ],
  mnemonic:'5 bước trồng cây: 1️⃣ Chuẩn bị – 2️⃣ Chắn lỗ thoát nước – 3️⃣ Cho giá thể – 4️⃣ Đặt cây, lấp gốc – 5️⃣ Tưới nước',
  practice:[
   O('Sắp xếp đúng các bước trồng hoa, cây cảnh trong chậu:',['Chuẩn bị vật liệu, vật dụng, dụng cụ','Đặt lưới nhỏ hoặc viên sỏi lên lỗ thoát nước','Cho một lượng giá thể vừa đủ vào chậu','Đặt cây thẳng giữa chậu, lấp kín gốc và rễ, ấn nhẹ','Tưới nhẹ nước quanh gốc cây'],'Thứ tự đúng gồm 5 bước: chuẩn bị → chắn lỗ thoát nước → cho giá thể → đặt cây, lấp gốc → tưới nước.'),
   M('Vật gì được đặt lên trên lỗ thoát nước ở đáy chậu?',['Tấm lưới nhỏ hay viên sỏi lớn hơn lỗ thoát nước','Cục đất sét bịt kín lỗ','Một tờ giấy','Không đặt gì'],0,'Dùng tấm lưới nhỏ hay viên sỏi có kích thước lớn hơn lỗ thoát nước đặt lên trên lỗ thoát nước.'),
   M('Khi đặt cây vào chậu, em cần làm gì?',['Đặt cây thẳng giữa chậu, cho giá thể lấp kín gốc và rễ, ấn nhẹ quanh gốc','Đặt cây nghiêng sát thành chậu','Để rễ lộ ra ngoài','Nén thật mạnh giá thể'],0,'Đặt cây đứng thẳng ở giữa chậu, thêm giá thể cho đến khi lấp kín gốc và rễ, dùng tay ấn nhẹ quanh gốc cây cho chắc chắn.'),
   T('Bước cuối cùng khi trồng cây trong chậu là tưới nhẹ nước quanh gốc cây.',true,'Đúng. Bước 5 là tưới nhẹ nước quanh gốc cây.'),
   M('Cây giống dùng để trồng cần như thế nào?',['Khoẻ mạnh','Bị héo úa','Bị sâu bệnh','Không cần cây'],0,'Cần chọn cây giống khoẻ mạnh, chậu và giá thể phù hợp.'),
   P('Nối bước trồng cây với việc cần làm:',[['Bước 1','Chuẩn bị vật liệu, vật dụng, dụng cụ'],['Bước 2','Đặt lưới hoặc sỏi lên lỗ thoát nước'],['Bước 3','Cho giá thể vừa đủ vào chậu'],['Bước 5','Tưới nhẹ nước quanh gốc cây']],'Bước 1 chuẩn bị; bước 2 chắn lỗ thoát nước; bước 3 cho giá thể; bước 4 đặt cây; bước 5 tưới nước.'),
   T('Sau khi trồng cây xong cần thu dọn dụng cụ và vệ sinh sạch sẽ.',true,'Đúng. Luôn đảm bảo an toàn lao động và vệ sinh môi trường.'),
   M('Trồng hoa, cây cảnh trong chậu gồm mấy bước?',['5 bước','3 bước','7 bước','10 bước'],0,'Trồng hoa, cây cảnh trong chậu gồm 5 bước.')
  ]
},
{
  id:6,title:'Chăm sóc hoa, cây cảnh trong chậu',short:'Chăm sóc hoa, cây cảnh trong chậu',emoji:'💧',color:'#2b9a9a',bg:'#cdeeee',min:13,extra:true,
  goals:['Mô tả được các công việc chủ yếu chăm sóc một số loại hoa và cây cảnh phổ biến','Chăm sóc được một số loại hoa và cây cảnh trong chậu'],
  theory:[
   {h:'1. Đảm bảo đủ ánh sáng',e:'☀️',pts:['Hoa, cây cảnh cần đủ ánh sáng để quang hợp','Thiếu ánh sáng: cây yếu, vươn dài, dễ đổ; thân, lá nhạt màu hoặc bị vàng úa','Ánh sáng quá mạnh: có thể làm cây bị vàng hoặc cháy lá','Cần cung cấp đủ ánh sáng cho cây'],dog:'Cây cũng giống em, cần ánh nắng vừa đủ mới khoẻ!'},
   {h:'2. Tưới nước',e:'🚿',pts:['Cây đủ nước và cây thiếu nước có hình dạng khác nhau','Cách tưới: bình xịt, hệ thống tưới nhỏ giọt, bình tưới cây','Thiếu hoặc thừa nước đều ảnh hưởng đến sự sống và phát triển của cây','Dùng bình tưới cây hoặc dụng cụ phù hợp để tưới nhẹ, đều và đủ ẩm toàn bộ phần giá thể; tưới định kì phù hợp từng loại cây'],dog:'Tưới vừa đủ thôi nhé, đừng quá nhiều hay quá ít!'},
   {h:'3. Bón phân',e:'🧪',pts:['Bón đều xung quanh gốc cây','Pha với nước và tưới vào gốc cây','Pha với nước và phun lên lá cây','Bón phân đúng cách giúp cây phát triển tốt; tuỳ từng loại phân bón mà có cách bón khác nhau'],dog:'Phân bón là "bữa ăn bổ dưỡng" của cây đó.'},
   {h:'4. Cắt tỉa, vệ sinh và bắt sâu',e:'✂️',pts:['Vệ sinh lá cây','Bắt sâu cho cây','Cắt tỉa hoa đã tàn','Cần thường xuyên cắt tỉa, vệ sinh và bắt sâu để cây luôn tươi đẹp và phát triển tốt','Bảo vệ cây khỏi sự phá hoại của các động vật khác như ốc sên, vật nuôi trong nhà…'],dog:'Chăm cây mỗi ngày, cây sẽ đền đáp bằng hoa thật đẹp!',tip:'4 việc chăm sóc: Sáng – Nước – Phân – Tỉa.'}
  ],
  mnemonic:'4 việc chăm cây: ☀️ Ánh sáng – 💧 Nước – 🧪 Phân – ✂️ Tỉa & bắt sâu',
  practice:[
   M('Khi thiếu ánh sáng, cây sẽ như thế nào?',['Yếu, vươn dài, lá nhạt màu hoặc vàng úa','Xanh tốt hơn','Ra nhiều hoa hơn','Không thay đổi'],0,'Thiếu ánh sáng cây sẽ yếu, vươn dài, dễ đổ, thân lá nhạt màu hoặc bị vàng úa.'),
   M('Ánh sáng quá mạnh có thể làm cây bị gì?',['Vàng hoặc cháy lá','Lớn rất nhanh','Mọc thêm rễ','Không bị gì'],0,'Ánh sáng quá mạnh có thể làm cây bị vàng hoặc cháy lá.'),
   T('Thiếu hoặc thừa nước đều ảnh hưởng đến sự sống và phát triển của cây.',true,'Đúng. Cây cần được tưới đủ nước.'),
   M('Cách tưới nước nào là đúng?',['Dùng bình tưới, tưới nhẹ, đều và đủ ẩm toàn bộ giá thể','Đổ cả xô nước vào chậu','Tưới thật mạnh vào hoa','Không bao giờ tưới'],0,'Dùng bình tưới cây hoặc dụng cụ phù hợp để tưới nhẹ, đều và đủ ẩm toàn bộ phần giá thể.'),
   X('Có những cách bón phân nào cho cây?',['Bón đều xung quanh gốc cây','Pha với nước và tưới vào gốc cây','Pha với nước và phun lên lá cây','Đổ nguyên bao phân lên cây'],[0,1,2],'Ba cách bón phân đúng: bón đều quanh gốc, pha nước tưới gốc, pha nước phun lên lá.'),
   P('Nối công việc chăm sóc với tác dụng:',[['Bắt sâu','Loại bỏ sâu hại phá cây'],['Cắt tỉa hoa đã tàn','Giúp cây gọn đẹp, phát triển tốt'],['Bón phân','Cung cấp dinh dưỡng cho cây'],['Tưới nước','Giữ cho cây đủ ẩm']],'Mỗi công việc chăm sóc đều giúp cây luôn tươi đẹp và phát triển tốt.'),
   T('Cần thường xuyên cắt tỉa, vệ sinh và bắt sâu cho hoa, cây cảnh.',true,'Đúng. Để cây luôn tươi đẹp và phát triển tốt.'),
   M('Vì sao phải bón phân cho hoa, cây cảnh?',['Giúp cây phát triển tốt','Để cây ngừng lớn','Để cây đổi màu thành xanh dương','Không có lí do'],0,'Bón phân đúng cách giúp cây phát triển tốt, phát huy hiệu quả của phân bón.')
  ]
}
];

/* ===== Nội dung ôn tập cuối kì I theo đề cương (Bài 1–5) ===== */
// Đề cuối kì I tạm thời KHÔNG gồm Bài 6. Khi cần thêm, đổi thành [1,2,3,4,5,6] (và sửa chữ "bài 1 – 5" ở mục Ôn tập).
const EXAM_LESSONS=[1,2,3,4,5];

// Câu hỏi tự luận trong đề cương (hiện đáp án gợi ý để con tự đối chiếu)
const OPEN_QS=[
 {l:1,q:'Hãy chia sẻ với bạn về những nơi được trang trí bằng hoa, cây cảnh mà em biết.',a:'Những nơi được trang trí bằng hoa, cây cảnh là: nhà ở, trung tâm thương mại, sân vườn…'},
 {l:1,q:'Hãy suy nghĩ và chia sẻ với các bạn ý tưởng dùng hoa, cây cảnh để trang trí trong căn phòng hoặc ngôi nhà em đang ở.',a:'Ý tưởng dùng hoa, cây cảnh để trang trí trong căn phòng hoặc ngôi nhà em đang ở: đặt hoa vào chai hoặc lọ và treo chúng bằng dây trên tường; trồng những bụi cây phi thuỷ trước hiên nhà; sử dụng những loại cây cung cấp oxi để trong phòng ngủ.'},
 {l:1,q:'Kể thêm một số loại hoa, cây cảnh có khả năng làm sạch không khí mà em biết.',a:'Hoa nhài, cây đèn nhện (dây nhện), cây hương thảo, cây thường xuân, hoa oải hương, cây trầu bà, hoa đỗ quyên.'},
 {l:1,q:'Em hãy đề xuất ý tưởng trồng một loại hoa, cây cảnh có khả năng làm sạch không khí trong khuôn viên trường học của em.',a:'Cây tòng lá đốm là cây trồng bồn hoa trường học giúp thanh lọc không khí. Lá của loài cây này có màu sắc bắt mắt và sắc sỡ nên chúng rất được ưa chuộng làm cây cảnh quan trang trí. Với đặc điểm này chúng giúp tạo nên một không gian thêm tươi sáng và sống động. Cây tòng có khả năng đào thải và lọc được khí độc hại, làm sạch không khí xung quanh chúng.'},
 {l:2,q:'Hãy giới thiệu với các bạn một loại hoa hồng mà em biết.',a:'Cây hoa hồng bụi: cây mọc thành bụi thẳng đứng, thân cứng cáp, phát triển thành bụi lớn, thân to, chiều cao từ 0,5 m đến 2 m. Một số cây hoa hồng bụi mọc dạng thấp tạo lớp phủ mặt đất tốt, trong khi những cây khác có tác dụng tốt để tạo thành hàng rào trang trí cảnh quan.'},
 {l:3,q:'Em muốn trồng một cây để bàn trong lớp. Em chọn chậu và giá thể nào? Vì sao em chọn loại chậu đó?',a:'Em chọn chậu nhựa có lỗ thoát nước ở đáy, có đĩa lót chậu và giá thể xơ dừa để trồng cây để bàn trong lớp. Vì chậu nhựa nhẹ, dễ di chuyển, không dễ vỡ. Giá thể xơ dừa nhẹ, tơi xốp và giữ ẩm tốt, giúp cây phát triển.'}
];

const CAP_COLORS=['#3b8a86','#e15f52','#3d6fb6','#4a9a5b','#f2a03d','#8a5fc0','#e0709b','#2f3f66'];
const SCARF_COLORS=['#e15f52','#3d6fb6','#4a9a5b','#f2c24d','#8a5fc0','#e0709b','#2fa7b5','#f08a3c'];
