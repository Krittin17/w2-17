import { View, Text, Image,  TouchableOpacity } from "react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"


type PostProps = {
    username: string,
    pf: string,
    caption: string,
    image?: string
  

}
export default function Post({ username, caption, image, pf }: PostProps) {

    const [Like, setLike] = useState(0)

    return (


        <View style={{ backgroundColor: "orange", padding: 15, borderRadius: 15, }}>

            <View style={{flexDirection:"row", alignItems:"center", gap:10}} >
                <Image source={{uri: pf}} style={{width:40, height: 40, borderRadius: 50}} />
            <Text style={{ fontSize: 20, fontWeight: "600" }}>{username}</Text>
            </View>
            
            <View style={{marginTop:10, marginBottom:5}}>
            <Text>{caption}</Text>
            </View>
            {
                image && <Image source={{ uri: image }} style={{ width: "100%", height: 250 }} />
            }


            <View style={{ flexDirection: "row", gap: 15, marginTop: 10 }}>
                <TouchableOpacity onPress={() => setLike(Like + 1)} >
                    <Text>
                        <FontAwesome6 name="heart" size={30} color="red" />
                        <Text>{Like}</Text>
                        </Text>
                </TouchableOpacity>

                <Text>
                    <FontAwesome6 name="comment" size={30} color="black" />
                </Text>

                <Text>
                    <FontAwesome6 name="share" size={30} color="black" />
                </Text>
            </View>
        </View>


     

    )
}

4