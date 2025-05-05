import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { fetchWordDefinition } from '../utils/api'; // Yuqorida yozilgan API funksiyasi
import { DictionaryEntry } from '../components/types';
const vocabulary = [
  { id: '1', english: 'Stand out for', uzbek: 'Biror narsada ajralib turmoq' },
  { id: '2', english: 'Close friend', uzbek: "Yaqin do'st" },
  { id: '3', english: 'Fix', uzbek: 'Tuzatmoq' },
  { id: '4', english: 'Crowd', uzbek: 'Olomon' },
  { id: '5', english: 'Give up', uzbek: 'Taslim bo‘lmoq, voz kechmoq' },
  { id: '6', english: 'Look after', uzbek: 'G‘amxo‘rlik qilmoq' },
  { id: '7', english: 'Make a decision', uzbek: 'Qaror qabul qilmoq' },
  { id: '8', english: 'Catch a cold', uzbek: 'Shamollamoq' },
  { id: '9', english: 'Turn on', uzbek: 'Yoqmoq (elektr qurilmani)' },
  { id: '10', english: 'Turn off', uzbek: 'O‘chirmoq (elektr qurilmani)' },
  { id: '11', english: 'Pick up', uzbek: 'Ko‘tarmoq yoki olib ketmoq' },
  { id: '12', english: 'Break down', uzbek: 'Buzilmoq, ishdan chiqmoq' },
  { id: '13', english: 'Run out of', uzbek: 'Tugamoq (resurs)' },
  { id: '14', english: 'Get along with', uzbek: 'Til topishmoq' },
  { id: '15', english: 'Wake up', uzbek: 'Uyg‘onmoq' },
  { id: '16', english: 'Go to bed', uzbek: 'Uxlashga yotmoq' },
  { id: '17', english: 'Fall asleep', uzbek: 'Uxlab qolmoq' },
  { id: '18', english: 'Set an alarm', uzbek: 'Budilnik qo‘ymoq' },
  { id: '19', english: 'Brush teeth', uzbek: 'Tish tozalamoq' },
  { id: '20', english: 'Take a shower', uzbek: 'Dush qabul qilmoq' },
  { id: '21', english: 'Get dressed', uzbek: 'Kiyinmoq' },
  { id: '22', english: 'Be late', uzbek: 'Kech qolmoq' },
  { id: '23', english: 'Be on time', uzbek: 'O‘z vaqtida bo‘lmoq' },
  { id: '24', english: 'Have breakfast', uzbek: 'Nonushta qilmoq' },
  { id: '25', english: 'Have lunch', uzbek: 'Tushlik qilmoq' },
  { id: '26', english: 'Have dinner', uzbek: 'Kechki ovqat qilmoq' },
  { id: '27', english: 'Do homework', uzbek: 'Uy vazifasini qilmoq' },
  { id: '28', english: 'Go shopping', uzbek: 'Do‘konga bormoq' },
  { id: '29', english: 'Clean the room', uzbek: 'Xonani tozalamoq' },
  { id: '30', english: 'Wash the dishes', uzbek: 'Idish-tovoq yuvmoq' },
  { id: '31', english: 'Do the laundry', uzbek: 'Kir yuvmoq' },
  { id: '32', english: 'Watch TV', uzbek: 'Televizor ko‘rmoq' },
  { id: '33', english: 'Listen to music', uzbek: 'Musiqa tinglamoq' },
  { id: '34', english: 'Play a game', uzbek: 'O‘yin o‘ynamoq' },
  { id: '35', english: 'Read a book', uzbek: 'Kitob o‘qimoq' },
  { id: '36', english: 'Write a letter', uzbek: 'Xat yozmoq' },
  { id: '37', english: 'Go to school', uzbek: 'Maktabga bormoq' },
  { id: '38', english: 'Go to work', uzbek: 'Ishga bormoq' },
  { id: '39', english: 'Come back home', uzbek: 'Uyga qaytmoq' },
  { id: '40', english: 'Take a break', uzbek: 'Tanaffus qilmoq' },
  { id: '41', english: 'Drink water', uzbek: 'Suv ichmoq' },
  { id: '42', english: 'Ride a bike', uzbek: 'Velosiped minmoq' },
  { id: '43', english: 'Drive a car', uzbek: 'Mashina haydamoq' },
  { id: '44', english: 'Fly a plane', uzbek: 'Samolyotni boshqarmoq' },
  { id: '45', english: 'Take a photo', uzbek: 'Rasmga tushirmoq' },
  { id: '46', english: 'Answer the phone', uzbek: 'Telefonga javob bermoq' },
  { id: '47', english: 'Send an email', uzbek: 'Elektron xat yubormoq' },
  { id: '48', english: 'Make a call', uzbek: 'Qo‘ng‘iroq qilmoq' },
  { id: '49', english: 'Tell a story', uzbek: 'Hikoya aytmoq' },
  { id: '50', english: 'Ask a question', uzbek: 'Savol bermoq' },
  { id: '51', english: 'Answer a question', uzbek: 'Savolga javob bermoq' },
  { id: '52', english: 'Get married', uzbek: 'Uylanmoq / turmushga chiqmoq' },
  { id: '53', english: 'Get divorced', uzbek: 'Ajrashmoq' },
  { id: '54', english: 'Have children', uzbek: 'Farzandli bo‘lmoq' },
  { id: '55', english: 'Grow up', uzbek: 'Voyaga yetmoq' },
  { id: '56', english: 'Go abroad', uzbek: 'Chet elga bormoq' },
  { id: '57', english: 'Stay at home', uzbek: 'Uyda qolmoq' },
  { id: '58', english: 'Wake up early', uzbek: 'Erta uyg‘onmoq' },
  { id: '59', english: 'Go to the gym', uzbek: 'Sport zaliga bormoq' },
  { id: '60', english: 'Do exercise', uzbek: 'Mashq qilmoq' },
  { id: '61', english: 'Eat healthy food', uzbek: 'Sog‘lom ovqat yemoq' },
  { id: '62', english: 'Get sick', uzbek: 'Kasal bo‘lib qolmoq' },
  { id: '63', english: 'Take medicine', uzbek: 'Dori ichmoq' },
  { id: '64', english: 'Go to the doctor', uzbek: 'Shifokorga bormoq' },
  { id: '65', english: 'Feel better', uzbek: 'O‘zini yaxshi his qilmoq' },
  { id: '66', english: 'Fall in love', uzbek: 'Sevib qolmoq' },
  { id: '67', english: 'Make friends', uzbek: 'Do‘st orttirmoq' },
  { id: '68', english: 'Go out', uzbek: 'Sayrga chiqmoq / tashqariga chiqmoq' },
  { id: '69', english: 'Have fun', uzbek: 'Zavqlanmoq' },
  { id: '70', english: 'Laugh a lot', uzbek: 'Ko‘p kulmoq' },
  { id: '71', english: 'Cry', uzbek: 'Yig‘lamoq' },
  { id: '72', english: 'Be happy', uzbek: 'Baxtli bo‘lmoq' },
  { id: '73', english: 'Be sad', uzbek: 'Xafa bo‘lmoq' },
  { id: '74', english: 'Be angry', uzbek: 'Jahli chiqmoq' },
  { id: '75', english: 'Apologize', uzbek: 'Kechirim so‘ramoq' },
  { id: '76', english: 'Forgive', uzbek: 'Kechirmoq' },
  { id: '77', english: 'Forget', uzbek: 'Unutmoq' },
  { id: '78', english: 'Remember', uzbek: 'Eslamoq' },
  { id: '79', english: 'Learn new things', uzbek: 'Yangi narsalarni o‘rganmoq' },
  { id: '80', english: 'Teach', uzbek: 'O‘qitmoq' },
  { id: '81', english: 'Pass an exam', uzbek: 'Imtihondan o‘tmoq' },
  { id: '82', english: 'Fail an exam', uzbek: 'Imtihondan yiqilmoq' },
  { id: '83', english: 'Go to university', uzbek: 'Universitetga o‘qishga kirmoq' },
  { id: '84', english: 'Graduate', uzbek: 'Bitirmoq (o‘qishni)' },
  { id: '85', english: 'Get a job', uzbek: 'Ish topmoq' },
  { id: '86', english: 'Lose a job', uzbek: 'Ishdan ayrilmoq' },
  { id: '87', english: 'Work hard', uzbek: 'Mehnat qilmoq' },
  { id: '88', english: 'Take a vacation', uzbek: 'Ta’tilga chiqmoq' },
  { id: '89', english: 'Go on a trip', uzbek: 'Sayohatga bormoq' },
  { id: '90', english: 'Book a ticket', uzbek: 'Chiptani band qilmoq' },
  { id: '91', english: 'Check in', uzbek: 'Ro‘yxatdan o‘tmoq (mehmonxona/aviatsiya)' },
  { id: '92', english: 'Take off', uzbek: 'Uchib ketmoq (samolyot)' },
  { id: '93', english: 'Land', uzbek: 'Qo‘nmoq (samolyot)' },
  { id: '94', english: 'Arrive', uzbek: 'Yetib kelmoq' },
  { id: '95', english: 'Leave', uzbek: 'Ketmoq' },
  { id: '96', english: 'Come', uzbek: 'Kelmoq' },
  { id: '97', english: 'Go', uzbek: 'Bormoq' },
  { id: '98', english: 'Stay', uzbek: 'Qolmoq' },
  { id: '99', english: 'Sleep', uzbek: 'Uxlamoq' },
  { id: '100', english: 'Dream', uzbek: 'Tush ko‘rmoq' }
];


const DictionarySearch = () => {
  const [word, setWord] = useState('');
  const [results, setResults] = useState<DictionaryEntry[] | null>(null);

  const handleSearch = async (text: string) => {
    setWord(text);
    if (text.length > 1) {
      const data = await fetchWordDefinition(text);
      setResults(data);
    } else {
      setResults(null);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search English word..."
        placeholderTextColor="white"
        value={word}
        onChangeText={handleSearch}
      />

      {results && (
        <View style={styles.resultBox}>
          <Text style={styles.word}>{results[0]?.word}</Text>

          {results[0]?.meanings.map((meaning, idx) => (
            <View key={idx} style={styles.meaningBox}>
              <Text style={styles.partOfSpeech}>{meaning.partOfSpeech}</Text>
              {meaning.definitions.slice(0, 2).map((def, j) => (
                <Text key={j} style={styles.definition}>• {def.definition}</Text>
              ))}
            </View>
          ))}
        </View>
      )}

      <View style={styles.container}>
        <FlatList
          data={vocabulary}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} activeOpacity={0.8}>
              <Text style={styles.english}>{item.english}</Text>
              <Text style={styles.uzbek}>{item.uzbek}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    color: 'white'
  },
  resultBox: {
    marginTop: 16,
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 10,
  },
  word: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  partOfSpeech: { fontStyle: 'italic', marginBottom: 4 },
  definition: { marginLeft: 10, marginBottom: 4 },
  meaningBox: { marginBottom: 10 },
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#1c1c1c',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  english: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00A9FF',
    marginBottom: 6,
  },
  uzbek: {
    fontSize: 16,
    color: '#ddd',
  },
});

export default DictionarySearch;
