const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetchData()
    .then(data => {
      setChildData(data);
      setLoading(false);
    })
    .catch(err => {
      setError("Failed to load data");
      setLoading(false);
    });
}, []);
🧩 UI Feedback
if (loading) return <p>Loading flipbook...</p>;
if (error) return <p>{error}</p>;
🔊 2. Secure Voice Uploads with Firebase Storage or S3
✅ Firebase Storage Setup
Initialize Firebase Storage

Use put() or uploadBytes() to upload .mp3 files

Store the download URL in Firestore
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const storage = getStorage();
const audioRef = ref(storage, `voices/${childId}/${month}.mp3`);
await uploadBytes(audioRef, file);
const voiceUrl = await getDownloadURL(audioRef);
🛡️ Security Rules
Ensure only authenticated users can upload:
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /voices/{userId}/{fileName} {
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
🖨️ 3. Enable Print/Share with HTML-to-PDF Tools
✅ Use html2pdf.js or react-to-print
Wrap your Flipbook in a printable container

Add a “Print My Flipbook” button
import { useReactToPrint } from 'react-to-print';

const handlePrint = useReactToPrint({
  content: () => flipbookRef.current,
});

<button onClick={handlePrint}>Print My Flipbook</button>
import { useReactToPrint } from 'react-to-print';

const handlePrint = useReactToPrint({
  content: () => flipbookRef.current,
});

<button onClick={handlePrint}>Print My Flipbook</button>
📤 Optional: Export to PDF
import html2pdf from 'html2pdf.js';

const element = document.getElementById('flipbook');
html2pdf().from(element).save('WingsOfTheYear.pdf');
Exclusive Non Exclusive Belong to Alicia C Lacy (c)
