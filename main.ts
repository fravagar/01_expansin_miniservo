let grados = 0
motor.servo(motor.Servos.S1, grados)
basic.pause(1000)
basic.forever(function () {
    for (let index = 0; index < 180; index++) {
        grados += 1
        motor.servo(motor.Servos.S1, grados)
        basic.pause(100)
    }
    for (let index = 0; index < 180; index++) {
        grados += -1
        motor.servo(motor.Servos.S1, grados)
        basic.pause(100)
    }
})
