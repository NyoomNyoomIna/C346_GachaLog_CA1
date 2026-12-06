import React, { useState } from 'react';
import { Alert, View, Button, Text, TextInput, StyleSheet } from 'react-native';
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
    buttonRow: {
        flexDirection: 'row',
        marginTop: 10,
    },
    buttonBox: {
        margin: 10,
        flex: 1,
    },
});

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.key);
    const [pity, setPity] = useState(String(route.params.pity));
    const [banner, setBanner] = useState(route.params.banner);
    const [type, setType] = useState(route.params.type);

    const setData = async (value) => {
        await AsyncStorage.setItem('gachadata', value);
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Character / Weapon Name:</Text>
            <TextInput
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Pity Count (1 - 90):</Text>
            <TextInput
                value={pity}
                keyboardType="numeric"
                style={styles.input}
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

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let pityNum = Number(pity);
                            if (!name.trim() || isNaN(pityNum) || pityNum < 1 || pityNum > 90) {
                                Alert.alert('Invalid Input', 'Please enter a name and pity between 1 and 90.');
                                return;
                            }

                            let oldIndex = 0;
                            if (route.params.type == 'Lost 50/50') {
                                oldIndex = 1;
                            } else if (route.params.type == 'Early Pity (< 40)') {
                                oldIndex = 2;
                            }

                            let newIndex = 0;
                            if (type == 'Lost 50/50') {
                                newIndex = 1;
                            } else if (type == 'Early Pity (< 40)') {
                                newIndex = 2;
                            }

                            let mydata = JSON.parse(route.params.datastring);

                            if (oldIndex == newIndex) {
                                mydata[oldIndex].data[route.params.index] = {
                                    key: name,
                                    pity: pityNum,
                                    banner: banner,
                                };
                            } else {
                                mydata[oldIndex].data.splice(route.params.index, 1);
                                mydata[newIndex].data.push({
                                    key: name,
                                    pity: pityNum,
                                    banner: banner,
                                });
                            }

                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);
                        }}
                    />
                </View>

                <View style={styles.buttonBox}>
                    <Button
                        title="Delete"
                        color="#c53030"
                        onPress={() => {
                            let indexnum = 0;
                            if (route.params.type == 'Lost 50/50') {
                                indexnum = 1;
                            } else if (route.params.type == 'Early Pity (< 40)') {
                                indexnum = 2;
                            }

                            Alert.alert('Are you sure?', '', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        let mydata = JSON.parse(route.params.datastring);
                                        mydata[indexnum].data.splice(route.params.index, 1);
                                        let stringdata = JSON.stringify(mydata);
                                        setData(stringdata);
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;