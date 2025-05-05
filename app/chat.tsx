import React, { useState } from 'react';
import {
  View, TextInput, TouchableOpacity, Text, FlatList,
  KeyboardAvoidingView, Platform, Alert, Pressable, Image
} from 'react-native';
interface Message {
  id: string;
  text: string;
  userName: string;
  avatar: string;
  timestamp: string;
  replyTo?: string;
}
const currentUser = {
  name: 'Khudoyberganov_0419',
  avatar: 'https://ui-avatars.com/api/?name=Najmiddin&background=random'
};
export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSend = () => {
    if (message.trim()) {
      if (editingId) {
        setMessages(prev =>
          prev.map(m => m.id === editingId ? { ...m, text: message } : m)
        );
        setEditingId(null);
      } else {
        const newMsg: Message = {
          id: Date.now().toString(),
          text: message,
          userName: currentUser.name,
          avatar: currentUser.avatar,
          timestamp: getCurrentTime(),
          replyTo: replyTo?.id
        };
        setMessages([...messages, newMsg]);
      }
      setMessage('');
      setReplyTo(null);
    }
  };

  const handleEdit = (id: string, text: string) => {
    setMessage(text);
    setEditingId(id);
    setSelectedId(null);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Message', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setMessages(prev => prev.filter(m => m.id !== id))
      }
    ]);
    setSelectedId(null);
  };

  const findMessageById = (id: string | undefined) => {
    return messages.find(m => m.id === id);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: '#121212' }}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => {
          const repliedMessage = findMessageById(item.replyTo);
          return (
            <Pressable onPress={() => setSelectedId(selectedId === item.id ? null : item.id)}>
              <View
                style={{
                  backgroundColor: '#1e1e1e',
                  padding: 12,
                  borderRadius: 15,
                  marginVertical: 5,
                  maxWidth: '80%',
                  alignSelf: item.userName === currentUser.name ? 'flex-end' : 'flex-start',
                  shadowColor: '#000',
                  shadowOpacity: 0.2,
                  shadowOffset: { width: 0, height: 1 },
                  shadowRadius: 2,
                  elevation: 2,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                  <Image source={{ uri: item.avatar }} style={{ width: 24, height: 24, borderRadius: 12, marginRight: 6 }} />
                  <Text style={{ color: '#999', fontSize: 12 }}>{item.userName}</Text>
                  <Text style={{ color: '#666', fontSize: 10, marginLeft: 8 }}>{item.timestamp}</Text>
                </View>

                {repliedMessage && (
                  <View style={{ borderLeftWidth: 3, borderLeftColor: '#555', paddingLeft: 8, marginBottom: 5 }}>
                    <Text style={{ fontSize: 12, color: '#aaa' }}>{repliedMessage.text}</Text>
                  </View>
                )}

                <Text style={{ fontSize: 16, color: 'white' }}>{item.text}</Text>

                {selectedId === item.id && (
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5 }}>
                    <TouchableOpacity onPress={() => {
                      setReplyTo(item);
                      setSelectedId(null);
                    }}>
                      <Text style={{ fontSize: 12, color: '#00bcd4', marginRight: 10 }}>Reply</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleEdit(item.id, item.text)}>
                      <Text style={{ fontSize: 12, color: '#4fc3f7', marginRight: 10 }}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDelete(item.id)}>
                      <Text style={{ fontSize: 12, color: '#f44336' }}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </Pressable>
          );
        }}
      />

      {replyTo && (
        <View style={{
          backgroundColor: '#2c2c2c',
          padding: 8,
          borderTopWidth: 1,
          borderColor: '#444',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Text style={{ color: '#bbb', fontStyle: 'italic' }}>Replying to: {replyTo.text}</Text>
          <TouchableOpacity onPress={() => setReplyTo(null)}>
            <Text style={{ color: '#f44336', marginLeft: 10 }}>×</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ flexDirection: 'row', padding: 10, borderTopWidth: 1, borderColor: '#333', backgroundColor: '#1a1a1a' }}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Write a message..."
          placeholderTextColor="#aaa"
          style={{
            flex: 1,
            paddingHorizontal: 15,
            paddingVertical: 10,
            borderRadius: 25,
            backgroundColor: '#333',
            fontSize: 16,
            color: 'white',
          }}
        />
        <TouchableOpacity onPress={handleSend} style={{ marginLeft: 10, alignSelf: 'center' }}>
          <Text style={{ fontSize: 16, color: '#00bcd4' }}>{editingId ? 'Update' : 'Send'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}



ChatScreen.tsx
