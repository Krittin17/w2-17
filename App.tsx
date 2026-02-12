import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Post from './Post';
import PostData from './post-data.json'
import { FontAwesome6 } from '@expo/vector-icons';

export default function App() {
  return (
    <SafeAreaView style={{ paddingHorizontal: 20, gap: 10 }}>
     <View style={{backgroundColor:"orange",width:380,height:50}}>
      <FontAwesome6 name="bars" size={20} color="black" marginTop="10" marginLeft="10" />
        <Text style={{fontWeight: "500",fontSize:30,marginLeft:40,marginTop:-30}}>Honda X Foodcord</Text>
      </View>


      <FlatList
        data={PostData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =>
          <Post
            username={item.username}
            caption={item.caption}
            image={item.image}
            pf={item.pf}
          />}
          contentContainerStyle={{gap: 10}}
      />


    </SafeAreaView>

  );
}


