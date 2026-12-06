import React, { useState } from 'react';
import { StatusBar, View, Button, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#f4f6f8',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#cbd5e0',
        backgroundColor: '#ffffff',
        padding: 10,
        borderRadius: 5,
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#cbd5e0',
        backgroundColor: '#ffffff',
        borderRadius: 5,
        marginBottom: 10,
    },
});

const Add = ({ navigation, route }) => {
    const [name, setName] = useState('');
    const [pity, setPity] = useState('');
    const [banner, setBanner] = useState('Character Event');
    const [type, setType] = useState('Won 50/50');

    const setData = async (value) => {
        await AsyncStorage.setItem('gachadata', value);
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <StatusBar />
            <Text style={styles.label}>Character / Weapon Name:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Castorice"
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Pity Count (1 - 90):</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. 74"
                keyboardType="numeric"
                onChangeText={(text) => setPity(text)}
            />

            <Text style={styles.label}>Banner Type:</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={banner} onValueChange={(value) => setBanner(value)}>
                    <Picker.Item label="Character Event" value="Character Event" />
                    <Picker.Item label="Weapon / Light Cone" value="Weapon / Light Cone" />
                    <Picker.Item label="Standard Banner" value="Standard Banner" />
                </Picker>
            </View>

            <Text style={styles.label}>Outcome:</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
                    <Picker.Item label="Won 50/50" value="Won 50/50" />
                    <Picker.Item label="Lost 50/50" value="Lost 50/50" />
                    <Picker.Item label="Early Pity (< 40)" value="Early Pity (< 40)" />
                </Picker>
            </View>

            <Button
                title="Submit"
                onPress={() => {
                    let pityNum = Number(pity);
                    if (!name.trim() || isNaN(pityNum) || pityNum < 1 || pityNum > 90) {
                        Alert.alert('Invalid Input', 'Please enter a name and pity between 1 and 90.');
                        return;
                    }

                    let mydata = JSON.parse(route.params.datastring);
                    let item = { key: name, pity: pityNum, banner: banner };

                    let indexnum = 0;
                    if (pityNum < 40 || type == 'Early Pity (< 40)') {
                        indexnum = 2;
                    } else if (type == 'Lost 50/50') {
                        indexnum = 1;
                    }

                    mydata[indexnum].data.push(item);
                    let stringdata = JSON.stringify(mydata);
                    setData(stringdata);
                }}
            />
        </View>
    );
};

export default Add;