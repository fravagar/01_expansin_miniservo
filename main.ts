let grados = 0
motor.servo(motor.Servos.S1, 0)
motor.servo(motor.Servos.S8, 0)
basic.pause(500)
basic.forever(function () {
    for (let index = 0; index < 180; index++) {
        grados += 1
        motor.servo(motor.Servos.S1, grados)
        basic.pause(50)
    }
    for (let index = 0; index < 180; index++) {
        grados += -1
        motor.servo(motor.Servos.S1, grados)
        basic.pause(50)
    }
})
basic.forever(function () {
    motor.servo(motor.Servos.S8, 0)
    basic.pause(1000)
    motor.servo(motor.Servos.S8, 90)
    basic.pause(1000)
    motor.servo(motor.Servos.S8, 180)
    basic.pause(1000)
    motor.servo(motor.Servos.S8, 90)
    basic.pause(1000)
    motor.servo(motor.Servos.S8, 0)
})
