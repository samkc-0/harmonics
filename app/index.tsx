import { useState } from "react";
import { Text, View, Pressable } from "react-native";

type ChallengeType = {
  key: string;
  refNote: number;
  interval: number;
  waveform: string;
  tolerance: number;
};

const data = [
  {
    key: "1",
    refNote: 110,
    interval: 12,
    waveform: "sine",
    tolerance: 0.1,
  },
  {
    key: "2",
    refNote: 216,
    interval: 7,
    waveform: "sawtooth",
    tolerance: 0.1,
  },
  {
    key: "3",
    refNote: 167,
    interval: 9,
    waveform: "sine",
    tolerance: 0.1,
  },
];

export default function Index() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [challenge, setChallenge] = useState<ChallengeType | undefined>(
    data[0],
  );

  const handleSuccess = () => {
    if (!challenge) return;
    const updatedProgress = [...completed, challenge.key];
    setCompleted(updatedProgress);

    const nextChallenge = data.find((x) => !updatedProgress.includes(x.key));

    if (nextChallenge) setChallenge(nextChallenge);
    else setChallenge(undefined);
  };

  if (!challenge) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Done</Text>
      </View>
    );
  }
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Challenge challenge={challenge} onSuccess={handleSuccess} />
    </View>
  );
}

type ChallengeProps = {
  challenge: ChallengeType;
  onSuccess: () => void;
};

function Challenge({ challenge, onSuccess }: ChallengeProps) {
  return (
    <View>
      <Text>
        `Reference not is {challenge.refNote} and {challenge.interval} semitones
        from that is {calcIntervalInHz(challenge.refNote, challenge.interval)}`
      </Text>
      <Pressable style={{ backgroundColor: "green" }} onPress={onSuccess}>
        <Text>Success</Text>
      </Pressable>
      <Pressable style={{ backgroundColor: "gold" }}>
        <Text>hint</Text>
      </Pressable>
    </View>
  );
}

function calcIntervalInHz(refFreq: number, semitones: number) {
  return refFreq * Math.pow(2, semitones / 12);
}
