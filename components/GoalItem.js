import { StyleSheet, Text, View, Pressable } from 'react-native';

function GoalItem({ text, id, onDelete }) {
    return (
            <Pressable android_ripple={{color: '#721010ff'}}
             onPress={() => {
                onDelete(id)
            }}
             style={({pressed}) => pressed && styles.pressedItem}>        
          <View style={styles.goalItem}>
                <Text style={styles.goalText}>{text}</Text>
          </View>
          </Pressable>
    );
};

export default GoalItem;

const styles = StyleSheet.create({
    goalItem: {
        margin: 4,
        alignItems: 'center',
        padding: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 6,
        backgroundColor: '#5e0acc',
        borderWidth: 1
    },
    goalText: {
        paddingRight: 10,
        flex: 1
    },
    pressedItem: {
        opacity: 0.5
    }  
});