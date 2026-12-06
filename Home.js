import React, { useState } from 'react';
import { StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#f4f6f8',
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    buttonBox: {
        flex: 1,
        marginHorizontal: 5,
    },
    opacityStyle: {
        borderWidth: 1,
        borderColor: '#cbd5e0',
        backgroundColor: '#ffffff',
        padding: 12,
        marginVertical: 4,
        borderRadius: 6,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'left',
    },
    subTextStyle: {
        fontSize: 13,
        color: '#555555',
    },
    pityStyle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#2b6cb0',
    },
    headerText: {
        fontSize: 18,
        marginTop: 8,
        padding: 8,
        textAlign: 'center',
        fontWeight: 'bold',
    },
});

const Home = ({ navigation }) => {
    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem('gachadata');
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };
    getData();

    const auditAccountLuck = () => {
        let totalPulls = 0;
        let totalFiveStars = 0;
        let wins = 0;
        let losses = 0;

        mydata.forEach((section) => {
            section.data.forEach((item) => {
                totalPulls += Number(item.pity);
                totalFiveStars += 1;
                if (section.title == 'Won 50/50') {
                    wins += 1;
                } else if (section.title == 'Lost 50/50') {
                    losses += 1;
                }
            });
        });

        if (totalFiveStars == 0) {
            Alert.alert('Account Luck Audit', 'No 5-star pulls logged yet!');
            return;
        }

        let avgPity = (totalPulls / totalFiveStars).toFixed(1);
        let total5050 = wins + losses;
        let winRate = total5050 > 0 ? ((wins / total5050) * 100).toFixed(1) + '%' : 'N/A';

        Alert.alert(
            'Account Luck Audit',
            `Total 5-Stars: ${totalFiveStars}\n` +
            `Total Pulls Spent: ${totalPulls}\n` +
            `Average Pity: ${avgPity}\n` +
            `50/50 Win Rate: ${winRate}`
        );
    };

    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        key: item.key,
                        pity: item.pity,
                        banner: item.banner,
                        datastring: datastr,
                    });
                }}
            >
                <View>
                    <Text style={styles.textStyle}>{item.key}</Text>
                    <Text style={styles.subTextStyle}>{item.banner}</Text>
                </View>
                <Text style={styles.pityStyle}>{item.pity} Pity</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar />
            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Add Pull"
                        onPress={() => {
                            let datastr = JSON.stringify(mydata);
                            navigation.navigate('Add', { datastring: datastr });
                        }}
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button
                        title="Audit Account Luck"
                        color="#2f855a"
                        onPress={auditAccountLuck}
                    />
                </View>
            </View>

            <SectionList
                sections={mydata}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, bgcolor } }) => (
                    <Text style={[styles.headerText, { backgroundColor: bgcolor }]}>
                        {title}
                    </Text>
                )}
            />
        </View>
    );
};

export default Home;