basic.forever(function () {
    motor.servo(motor.Servos.S1, 0)
    basic.pause(1000)
    motor.servo(motor.Servos.S1, 180)
    basic.pause(1000)
})
